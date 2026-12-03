import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ApiBadRequestErrorResponseBodySchema = type({
  code: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Error code'),
  message: type('string').describe('Error message'),
  status: type('string').describe('Error status'),
})

export type ApiBadRequestErrorResponseBody = typeof ApiBadRequestErrorResponseBodySchema.infer

export const ApiForbiddenErrorResponseBodySchema = type({
  code: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Error code'),
  message: type('string').describe('Error message'),
  status: type('string').describe('Error status'),
})

export type ApiForbiddenErrorResponseBody = typeof ApiForbiddenErrorResponseBodySchema.infer

export const ApiInternalServerErrorResponseBodySchema = type({
  code: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Error code'),
  message: type('string').describe('Error message'),
  status: type('string').describe('Error status'),
})

export type ApiInternalServerErrorResponseBody =
  typeof ApiInternalServerErrorResponseBodySchema.infer

export const ApiNotFoundErrorResponseBodySchema = type({
  code: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Error code'),
  message: type('string').describe('Error message'),
  status: type('string').describe('Error status'),
})

export type ApiNotFoundErrorResponseBody = typeof ApiNotFoundErrorResponseBodySchema.infer

export const ApiParameterTooLongErrorResponseBodySchema = type({
  code: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Error code'),
  message: type('string').describe('Error message'),
  status: type('string').describe('Error status'),
})

export type ApiParameterTooLongErrorResponseBody =
  typeof ApiParameterTooLongErrorResponseBodySchema.infer

export const ApiTooManyRequestsErrorResponseBodySchema = type({
  code: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Error code'),
  message: type('string').describe('Error message'),
  status: type('string').describe('Error status'),
})

export type ApiTooManyRequestsErrorResponseBody =
  typeof ApiTooManyRequestsErrorResponseBodySchema.infer

export const ApiUnauthorizedErrorResponseBodySchema = type({
  code: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Error code'),
  message: type('string').describe('Error message'),
  status: type('string').describe('Error status'),
})

export type ApiUnauthorizedErrorResponseBody = typeof ApiUnauthorizedErrorResponseBodySchema.infer

export const AssetsInfoCurrentAssetsReceivablesSchema = type({
  'total_receivables?': type('number').describe('Total receivables'),
  'accounts_receivable?': type('number').describe('Accounts receivable'),
  'gross_accounts_receivable?': type('number').describe('Gross accounts receivable'),
  'allowance_for_doubtful_accounts_receivable?': type('number').describe(
    'Allowance for doubtful accounts receivable',
  ),
  'receivables_adjustments_allowances?': type('number').describe(
    'Receivables adjustments allowances',
  ),
  'other_receivables?': type('number').describe('Other receivables'),
  'due_from_related_parties_current?': type('number').describe('Due from related parties current'),
  'taxes_receivable?': type('number').describe('Taxes receivable'),
  'accrued_interest_receivable?': type('number').describe('Accrued interest receivable'),
  'notes_receivable?': type('number').describe('Notes receivable'),
  'loans_receivable?': type('number').describe('Loans receivable'),
}).describe('Receivables information')

export type AssetsInfoCurrentAssetsReceivables =
  typeof AssetsInfoCurrentAssetsReceivablesSchema.infer

export const AssetsInfoCurrentAssetsInventorySchema = type({
  'total_inventory?': type('number').describe('Total inventory'),
  'inventories_adjustments_allowances?': type('number').describe(
    'Inventories adjustments allowances',
  ),
  'other_inventories?': type('number').describe('Other inventories'),
  'finished_goods?': type('number').describe('Finished goods'),
  'work_in_process?': type('number').describe('Work in process'),
  'raw_materials?': type('number').describe('Raw materials'),
}).describe('Inventory information')

export type AssetsInfoCurrentAssetsInventory = typeof AssetsInfoCurrentAssetsInventorySchema.infer

export const AssetsInfoCurrentAssetsSchema = type({
  'total_current_assets?': type('number').describe('Total current assets'),
  'cash_cash_equivalents_and_short_term_investments?': type('number').describe(
    'Cash cash equivalents and short term investments',
  ),
  'cash_and_cash_equivalents?': type('number').describe('Cash and cash equivalents'),
  'cash_equivalents?': type('number').describe('Cash equivalents'),
  'cash_financial?': type('number').describe('Cash financial'),
  'other_short_term_investments?': type('number').describe('Other short term investments'),
  'restricted_cash?': type('number').describe('Restricted cash'),
  'receivables?': AssetsInfoCurrentAssetsReceivablesSchema,
  'inventory?': AssetsInfoCurrentAssetsInventorySchema,
  'prepaid_assets?': type('number').describe('Prepaid assets'),
  'current_deferred_assets?': type('number').describe('Current deferred assets'),
  'current_deferred_taxes_assets?': type('number').describe('Current deferred taxes assets'),
  'assets_held_for_sale_current?': type('number').describe('Assets held for sale current'),
  'hedging_assets_current?': type('number').describe('Hedging assets current'),
  'other_current_assets?': type('number').describe('Other current assets'),
}).describe('Current assets information')

export type AssetsInfoCurrentAssets = typeof AssetsInfoCurrentAssetsSchema.infer

export const AssetsInfoNonCurrentAssetsGoodwillAndOtherIntangibleAssetsSchema = type({
  'goodwill?': type('number').describe('Goodwill'),
  'other_intangible_assets?': type('number').describe('Other intangible assets'),
  'total_goodwill_and_intangible_assets?': type('number').describe(
    'Total goodwill and intangible assets',
  ),
}).describe('Goodwill and other intangible assets information')

export type AssetsInfoNonCurrentAssetsGoodwillAndOtherIntangibleAssets =
  typeof AssetsInfoNonCurrentAssetsGoodwillAndOtherIntangibleAssetsSchema.infer

export const AssetsInfoNonCurrentAssetsSchema = type({
  'total_non_current_assets?': type('number').describe('Total non current assets'),
  'financial_assets?': type('number').describe('Financial assets'),
  'investments_and_advances?': type('number').describe('Investments and advances'),
  'other_investments?': type('number').describe('Other investments'),
  'investment_in_financial_assets?': type('number').describe('Investment in financial assets'),
  'held_to_maturity_securities?': type('number').describe('Held to maturity securities'),
  'available_for_sale_securities?': type('number').describe('Available for sale securities'),
  'financial_assets_designated_as_fair_value_through_profit_or_loss_total?': type(
    'number',
  ).describe('Financial assets designated as fair value through profit or loss total'),
  'trading_securities?': type('number').describe('Trading securities'),
  'long_term_equity_investment?': type('number').describe('Long term equity investment'),
  'investments_in_joint_ventures_at_cost?': type('number').describe(
    'Investments in joint ventures at cost',
  ),
  'investments_in_other_ventures_under_equity_method?': type('number').describe(
    'Investments in other ventures under equity method',
  ),
  'investments_in_associates_at_cost?': type('number').describe(
    'Investments in associates at cost',
  ),
  'investments_in_subsidiaries_at_cost?': type('number').describe(
    'Investments in subsidiaries at cost',
  ),
  'investment_properties?': type('number').describe('Investment properties'),
  'goodwill_and_other_intangible_assets?':
    AssetsInfoNonCurrentAssetsGoodwillAndOtherIntangibleAssetsSchema,
  'net_ppe?': type('number').describe('Net ppe'),
  'gross_ppe?': type('number').describe('Gross ppe'),
  'accumulated_depreciation?': type('number').describe('Accumulated depreciation'),
  'leases?': type('number').describe('Leases'),
  'construction_in_progress?': type('number').describe('Construction in progress'),
  'other_properties?': type('number').describe('Other properties'),
  'machinery_furniture_equipment?': type('number').describe('Machinery furniture equipment'),
  'buildings_and_improvements?': type('number').describe('Buildings and improvements'),
  'land_and_improvements?': type('number').describe('Land and improvements'),
  'properties?': type('number').describe('Properties'),
  'non_current_accounts_receivable?': type('number').describe('Non current accounts receivable'),
  'non_current_note_receivables?': type('number').describe('Non current note receivables'),
  'due_from_related_parties_non_current?': type('number').describe(
    'Due from related parties non current',
  ),
  'non_current_prepaid_assets?': type('number').describe('Non current prepaid assets'),
  'non_current_deferred_assets?': type('number').describe('Non current deferred assets'),
  'non_current_deferred_taxes_assets?': type('number').describe(
    'Non current deferred taxes assets',
  ),
  'defined_pension_benefit?': type('number').describe('Defined pension benefit'),
  'other_non_current_assets?': type('number').describe('Other non current assets'),
}).describe('Non-current assets information')

export type AssetsInfoNonCurrentAssets = typeof AssetsInfoNonCurrentAssetsSchema.infer

export const AssetsInfoLiabilitiesCurrentLiabilitiesPayablesAndAccruedExpensesSchema = type({
  'total_payables_and_accrued_expenses?': type('number').describe(
    'Total payables and accrued expenses',
  ),
  'accounts_payable?': type('number').describe('Accounts payable'),
  'current_accrued_expenses?': type('number').describe('Current accrued expenses'),
  'interest_payable?': type('number').describe('Interest payable'),
  'payables?': type('number').describe('Payables'),
  'other_payable?': type('number').describe('Other payable'),
  'due_to_related_parties_current?': type('number').describe('Due to related parties current'),
  'dividends_payable?': type('number').describe('Dividends payable'),
  'total_tax_payable?': type('number').describe('Total tax payable'),
  'income_tax_payable?': type('number').describe('Income tax payable'),
}).describe('Payables and accrued expenses information')

export type AssetsInfoLiabilitiesCurrentLiabilitiesPayablesAndAccruedExpenses =
  typeof AssetsInfoLiabilitiesCurrentLiabilitiesPayablesAndAccruedExpensesSchema.infer

export const AssetsInfoLiabilitiesCurrentLiabilitiesSchema = type({
  'total_current_liabilities?': type('number').describe('Total current liabilities'),
  'current_debt_and_capital_lease_obligation?': type('number').describe(
    'Current debt and capital lease obligation',
  ),
  'current_debt?': type('number').describe('Current debt'),
  'current_capital_lease_obligation?': type('number').describe('Current capital lease obligation'),
  'other_current_borrowings?': type('number').describe('Other current borrowings'),
  'line_of_credit?': type('number').describe('Line of credit'),
  'commercial_paper?': type('number').describe('Commercial paper'),
  'current_notes_payable?': type('number').describe('Current notes payable'),
  'current_provisions?': type('number').describe('Current provisions'),
  'payables_and_accrued_expenses?':
    AssetsInfoLiabilitiesCurrentLiabilitiesPayablesAndAccruedExpensesSchema,
  'pension_and_other_post_retirement_benefit_plans_current?': type('number').describe(
    'Pension and other post retirement benefit plans current',
  ),
  'employee_benefits?': type('number').describe('Employee benefits'),
  'current_deferred_liabilities?': type('number').describe('Current deferred liabilities'),
  'current_deferred_revenue?': type('number').describe('Current deferred revenue'),
  'current_deferred_taxes_liabilities?': type('number').describe(
    'Current deferred taxes liabilities',
  ),
  'other_current_liabilities?': type('number').describe('Other current liabilities'),
  'liabilities_held_for_sale_non_current?': type('number').describe(
    'Liabilities held for sale non current',
  ),
}).describe('Current liabilities information')

export type AssetsInfoLiabilitiesCurrentLiabilities =
  typeof AssetsInfoLiabilitiesCurrentLiabilitiesSchema.infer

export const AssetsInfoLiabilitiesNonCurrentLiabilitiesLongTermDebtAndCapitalLeaseObligationSchema =
  type({
    'total_long_term_debt_and_capital_lease_obligation?': type('number').describe(
      'Total long term debt and capital lease obligation',
    ),
    'long_term_debt?': type('number').describe('Long term debt'),
    'long_term_capital_lease_obligation?': type('number').describe(
      'Long term capital lease obligation',
    ),
  }).describe('Long term debt and capital lease obligation information')

export type AssetsInfoLiabilitiesNonCurrentLiabilitiesLongTermDebtAndCapitalLeaseObligation =
  typeof AssetsInfoLiabilitiesNonCurrentLiabilitiesLongTermDebtAndCapitalLeaseObligationSchema.infer

export const AssetsInfoLiabilitiesNonCurrentLiabilitiesSchema = type({
  'total_non_current_liabilities_net_minority_interest?': type('number').describe(
    'Total non current liabilities net minority interest',
  ),
  'long_term_debt_and_capital_lease_obligation?':
    AssetsInfoLiabilitiesNonCurrentLiabilitiesLongTermDebtAndCapitalLeaseObligationSchema,
  'long_term_provisions?': type('number').describe('Long term provisions'),
  'non_current_pension_and_other_postretirement_benefit_plans?': type('number').describe(
    'Non current pension and other postretirement benefit plans',
  ),
  'non_current_accrued_expenses?': type('number').describe('Non current accrued expenses'),
  'due_to_related_parties_non_current?': type('number').describe(
    'Due to related parties non current',
  ),
  'trade_and_other_payables_non_current?': type('number').describe(
    'Trade and other payables non current',
  ),
  'non_current_deferred_liabilities?': type('number').describe('Non current deferred liabilities'),
  'non_current_deferred_revenue?': type('number').describe('Non current deferred revenue'),
  'non_current_deferred_taxes_liabilities?': type('number').describe(
    'Non current deferred taxes liabilities',
  ),
  'other_non_current_liabilities?': type('number').describe('Other non current liabilities'),
  'preferred_securities_outside_stock_equity?': type('number').describe(
    'Preferred securities outside stock equity',
  ),
  'derivative_product_liabilities?': type('number').describe('Derivative product liabilities'),
  'capital_lease_obligations?': type('number').describe('Capital lease obligations'),
  'restricted_common_stock?': type('number').describe('Restricted common stock'),
}).describe('Non-current liabilities information')

export type AssetsInfoLiabilitiesNonCurrentLiabilities =
  typeof AssetsInfoLiabilitiesNonCurrentLiabilitiesSchema.infer

export const EquityInfoCapitalStockSchema = type({
  'common_stock?': type('number').describe('Common stock'),
  'preferred_stock?': type('number').describe('Preferred stock'),
  'total_partnership_capital?': type('number').describe('Total partnership capital'),
  'general_partnership_capital?': type('number').describe('General partnership capital'),
  'limited_partnership_capital?': type('number').describe('Limited partnership capital'),
  'capital_stock?': type('number').describe('Capital stock'),
  'other_capital_stock?': type('number').describe('Other capital stock'),
  'additional_paid_in_capital?': type('number').describe('Additional paid in capital'),
  'retained_earnings?': type('number').describe('Retained earnings'),
  'treasury_stock?': type('number').describe('Treasury stock'),
  'treasury_shares_number?': type('number').describe('Treasury shares number'),
  'ordinary_shares_number?': type('number').describe('Ordinary shares number'),
  'preferred_shares_number?': type('number').describe('Preferred shares number'),
  'share_issued?': type('number').describe('Share issued'),
}).describe('Capital stock information')

export type EquityInfoCapitalStock = typeof EquityInfoCapitalStockSchema.infer

export const EquityInfoEquityAdjustmentsSchema = type({
  'gains_losses_not_affecting_retained_earnings?': type('number').describe(
    'Gains losses not affecting retained earnings',
  ),
  'other_equity_adjustments?': type('number').describe('Other equity adjustments'),
  'fixed_assets_revaluation_reserve?': type('number').describe('Fixed assets revaluation reserve'),
  'foreign_currency_translation_adjustments?': type('number').describe(
    'Foreign currency translation adjustments',
  ),
  'minimum_pension_liabilities?': type('number').describe('Minimum pension liabilities'),
  'unrealized_gain_loss?': type('number').describe('Unrealized gain loss'),
}).describe('Equity adjustments information')

export type EquityInfoEquityAdjustments = typeof EquityInfoEquityAdjustmentsSchema.infer

export const EquityInfoSchema = type({
  'total_equity_gross_minority_interest?': type('number').describe(
    'Total equity gross minority interest',
  ),
  'stockholders_equity?': type('number').describe('Stockholders equity'),
  'common_stock_equity?': type('number').describe('Common stock equity'),
  'preferred_stock_equity?': type('number').describe('Preferred stock equity'),
  'other_equity_interest?': type('number').describe('Other equity interest'),
  'minority_interest?': type('number').describe('Minority interest'),
  'total_capitalization?': type('number').describe('Total capitalization'),
  'net_tangible_assets?': type('number').describe('Net tangible assets'),
  'tangible_book_value?': type('number').describe('Tangible book value'),
  'invested_capital?': type('number').describe('Invested capital'),
  'working_capital?': type('number').describe('Working capital'),
  'capital_stock?': EquityInfoCapitalStockSchema,
  'equity_adjustments?': EquityInfoEquityAdjustmentsSchema,
  'net_debt?': type('number').describe('Net debt'),
  'total_debt?': type('number').describe('Total debt'),
}).describe('EquityInfo represents equity information')

export type EquityInfo = typeof EquityInfoSchema.infer

export const AssetsInfoLiabilitiesSchema = type({
  'total_liabilities_net_minority_interest?': type('number').describe(
    'Total liabilities net minority interest',
  ),
  'current_liabilities?': AssetsInfoLiabilitiesCurrentLiabilitiesSchema,
  'non_current_liabilities?': AssetsInfoLiabilitiesNonCurrentLiabilitiesSchema,
  'equity?': EquityInfoSchema,
}).describe('Liabilities information')

export type AssetsInfoLiabilities = typeof AssetsInfoLiabilitiesSchema.infer

export const AssetsInfoSchema = type({
  'total_assets?': type('number').describe('Total assets'),
  'current_assets?': AssetsInfoCurrentAssetsSchema,
  'non_current_assets?': AssetsInfoNonCurrentAssetsSchema,
  'liabilities?': AssetsInfoLiabilitiesSchema,
}).describe('AssetsInfo represents assets information in the balance sheet')

export type AssetsInfo = typeof AssetsInfoSchema.infer

export const BalanceSheetConsolidatedItemSchema = type({
  fiscal_date: type('string').describe('Date of fiscal period ending'),
  'assets?': AssetsInfoSchema,
}).describe('Balance sheet for a specific fiscal date')

export type BalanceSheetConsolidatedItem = typeof BalanceSheetConsolidatedItemSchema.infer

export const BondsResponseItemAccessSchema = type({
  global: type('string').describe('Level of access to the symbol'),
  plan: type('string').describe('The individual plan name for the symbol'),
  plan_business: type('string').describe('The business plan name for the symbol'),
}).describe('Info on which plan symbol is available (displayed then `show_plan` is `true`)')

export type BondsResponseItemAccess = typeof BondsResponseItemAccessSchema.infer

export const BondResponseItemSchema = type({
  symbol: type('string').describe('Bond symbol'),
  name: type('string').describe('Full name of the bond'),
  country: type('string').describe('Country where the bond is located'),
  currency: type('string').describe('Currency of the bond according to the ISO 4217 standard'),
  exchange: type('string').describe('Exchange where the bond is traded'),
  mic_code: type('string').describe('Market identifier code (MIC) under ISO 10383 standard'),
  type: type('string').describe('Type of the bond'),
  'access?': BondsResponseItemAccessSchema,
}).describe('BondResponseItem represents details of a bond')

export type BondResponseItem = typeof BondResponseItemSchema.infer

export const CashFlowDataCashFlowFromOperatingActivitiesSchema = type({
  'net_income_from_continuing_operations?': type('number').describe(
    'Net income from continuing operations',
  ),
  'operating_cash_flow?': type('number').describe('Operating cash flow'),
  'cash_flow_from_continuing_operating_activities?': type('number').describe(
    'Cash flow from continuing operating activities',
  ),
  'cash_from_discontinued_operating_activities?': type('number').describe(
    'Cash from discontinued operating activities',
  ),
  'cash_flow_from_discontinued_operation?': type('number').describe(
    'Cash flow from discontinued operation',
  ),
  'free_cash_flow?': type('number').describe('Free cash flow'),
  'cash_flows_from_used_in_operating_activities_direct?': type('number').describe(
    'Cash flows from used in operating activities direct',
  ),
  'taxes_refund_paid?': type('number').describe('Taxes refund paid'),
  'taxes_refund_paid_direct?': type('number').describe('Taxes refund paid direct'),
  'interest_received?': type('number').describe('Interest received'),
  'interest_received_direct?': type('number').describe('Interest received direct'),
  'interest_paid?': type('number').describe('Interest paid'),
  'interest_paid_direct?': type('number').describe('Interest paid direct'),
  'dividend_received?': type('number').describe('Dividend received'),
  'dividend_received_direct?': type('number').describe('Dividend received direct'),
  'dividend_paid?': type('number').describe('Dividend paid'),
  'dividend_paid_direct?': type('number').describe('Dividend paid direct'),
  'change_in_working_capital?': type('number').describe('Change in working capital'),
  'change_in_other_working_capital?': type('number').describe('Change in other working capital'),
  'change_in_receivables?': type('number').describe('Change in receivables'),
  'changes_in_account_receivables?': type('number').describe('Changes in account receivables'),
  'change_in_payables_and_accrued_expense?': type('number').describe(
    'Change in payables and accrued expense',
  ),
  'change_in_accrued_expense?': type('number').describe('Change in accrued expense'),
  'change_in_payable?': type('number').describe('Change in payable'),
  'change_in_dividend_payable?': type('number').describe('Change in dividend payable'),
  'change_in_account_payable?': type('number').describe('Change in account payable'),
  'change_in_tax_payable?': type('number').describe('Change in tax payable'),
  'change_in_income_tax_payable?': type('number').describe('Change in income tax payable'),
  'change_in_interest_payable?': type('number').describe('Change in interest payable'),
  'change_in_other_current_liabilities?': type('number').describe(
    'Change in other current liabilities',
  ),
  'change_in_other_current_assets?': type('number').describe('Change in other current assets'),
  'change_in_inventory?': type('number').describe('Change in inventory'),
  'change_in_prepaid_assets?': type('number').describe('Change in prepaid assets'),
  'other_non_cash_items?': type('number').describe('Other non cash items'),
  'excess_tax_benefit_from_stock_based_compensation?': type('number').describe(
    'Excess tax benefit from stock based compensation',
  ),
  'stock_based_compensation?': type('number').describe('Stock based compensation'),
  'unrealized_gain_loss_on_investment_securities?': type('number').describe(
    'Unrealized gain loss on investment securities',
  ),
  'provision_and_write_off_of_assets?': type('number').describe(
    'Provision and write off of assets',
  ),
  'asset_impairment_charge?': type('number').describe('Asset impairment charge'),
  'amortization_of_securities?': type('number').describe('Amortization of securities'),
  'deferred_tax?': type('number').describe('Deferred tax'),
  'deferred_income_tax?': type('number').describe('Deferred income tax'),
  'depreciation_amortization_depletion?': type('number').describe(
    'Depreciation amortization depletion',
  ),
  'depletion?': type('number').describe('Depletion'),
  'depreciation_and_amortization?': type('number').describe('Depreciation and amortization'),
  'amortization_cash_flow?': type('number').describe('Amortization cash flow'),
  'amortization_of_intangibles?': type('number').describe('Amortization of intangibles'),
  'depreciation?': type('number').describe('Depreciation'),
  'operating_gains_losses?': type('number').describe('Operating gains losses'),
  'pension_and_employee_benefit_expense?': type('number').describe(
    'Pension and employee benefit expense',
  ),
  'earnings_losses_from_equity_investments?': type('number').describe(
    'Earnings losses from equity investments',
  ),
  'gain_loss_on_investment_securities?': type('number').describe(
    'Gain loss on investment securities',
  ),
  'net_foreign_currency_exchange_gain_loss?': type('number').describe(
    'Net foreign currency exchange gain loss',
  ),
  'gain_loss_on_sale_of_ppe?': type('number').describe('Gain loss on sale of ppe'),
  'gain_loss_on_sale_of_business?': type('number').describe('Gain loss on sale of business'),
}).describe('Cash flow from operating activities')

export type CashFlowDataCashFlowFromOperatingActivities =
  typeof CashFlowDataCashFlowFromOperatingActivitiesSchema.infer

export const CashFlowDataCashFlowFromInvestingActivitiesSchema = type({
  'investing_cash_flow?': type('number').describe('Investing cash flow'),
  'cash_flow_from_continuing_investing_activities?': type('number').describe(
    'Cash flow from continuing investing activities',
  ),
  'cash_from_discontinued_investing_activities?': type('number').describe(
    'Cash from discontinued investing activities',
  ),
  'net_other_investing_changes?': type('number').describe('Net other investing changes'),
  'interest_received_cfi?': type('number').describe('Interest received cfi'),
  'dividends_received_cfi?': type('number').describe('Dividends received cfi'),
  'net_investment_purchase_and_sale?': type('number').describe('Net investment purchase and sale'),
  'sale_of_investment?': type('number').describe('Sale of investment'),
  'purchase_of_investment?': type('number').describe('Purchase of investment'),
  'net_investment_properties_purchase_and_sale?': type('number').describe(
    'Net investment properties purchase and sale',
  ),
  'sale_of_investment_properties?': type('number').describe('Sale of investment properties'),
  'purchase_of_investment_properties?': type('number').describe(
    'Purchase of investment properties',
  ),
  'net_business_purchase_and_sale?': type('number').describe('Net business purchase and sale'),
  'sale_of_business?': type('number').describe('Sale of business'),
  'purchase_of_business?': type('number').describe('Purchase of business'),
  'net_intangibles_purchase_and_sale?': type('number').describe(
    'Net intangibles purchase and sale',
  ),
  'sale_of_intangibles?': type('number').describe('Sale of intangibles'),
  'purchase_of_intangibles?': type('number').describe('Purchase of intangibles'),
  'net_ppe_purchase_and_sale?': type('number').describe('Net ppe purchase and sale'),
  'sale_of_ppe?': type('number').describe('Sale of ppe'),
  'purchase_of_ppe?': type('number').describe('Purchase of ppe'),
  'capital_expenditure_reported?': type('number').describe('Capital expenditure reported'),
  'capital_expenditure?': type('number').describe('Capital expenditure'),
}).describe('Cash flow from investing activities')

export type CashFlowDataCashFlowFromInvestingActivities =
  typeof CashFlowDataCashFlowFromInvestingActivitiesSchema.infer

export const CashFlowDataCashFlowFromFinancingActivitiesSchema = type({
  'financing_cash_flow?': type('number').describe('Financing cash flow'),
  'cash_flow_from_continuing_financing_activities?': type('number').describe(
    'Cash flow from continuing financing activities',
  ),
  'cash_from_discontinued_financing_activities?': type('number').describe(
    'Cash from discontinued financing activities',
  ),
  'net_other_financing_charges?': type('number').describe('Net other financing charges'),
  'interest_paid_cff?': type('number').describe('Interest paid cff'),
  'proceeds_from_stock_option_exercised?': type('number').describe(
    'Proceeds from stock option exercised',
  ),
  'cash_dividends_paid?': type('number').describe('Cash dividends paid'),
  'preferred_stock_dividend_paid?': type('number').describe('Preferred stock dividend paid'),
  'common_stock_dividend_paid?': type('number').describe('Common stock dividend paid'),
  'net_preferred_stock_issuance?': type('number').describe('Net preferred stock issuance'),
  'preferred_stock_payments?': type('number').describe('Preferred stock payments'),
  'preferred_stock_issuance?': type('number').describe('Preferred stock issuance'),
  'net_common_stock_issuance?': type('number').describe('Net common stock issuance'),
  'common_stock_payments?': type('number').describe('Common stock payments'),
  'common_stock_issuance?': type('number').describe('Common stock issuance'),
  'repurchase_of_capital_stock?': type('number').describe('Repurchase of capital stock'),
  'net_issuance_payments_of_debt?': type('number').describe('Net issuance payments of debt'),
  'net_short_term_debt_issuance?': type('number').describe('Net short term debt issuance'),
  'short_term_debt_payments?': type('number').describe('Short term debt payments'),
  'short_term_debt_issuance?': type('number').describe('Short term debt issuance'),
  'net_long_term_debt_issuance?': type('number').describe('Net long term debt issuance'),
  'long_term_debt_payments?': type('number').describe('Long term debt payments'),
  'long_term_debt_issuance?': type('number').describe('Long term debt issuance'),
  'issuance_of_debt?': type('number').describe('Issuance of debt'),
  'repayment_of_debt?': type('number').describe('Repayment of debt'),
  'issuance_of_capital_stock?': type('number').describe('Issuance of capital stock'),
}).describe('Cash flow from financing activities')

export type CashFlowDataCashFlowFromFinancingActivities =
  typeof CashFlowDataCashFlowFromFinancingActivitiesSchema.infer

export const CashFlowDataSupplementalDataSchema = type({
  'interest_paid_supplemental_data?': type('number').describe('Interest paid supplemental data'),
  'income_tax_paid_supplemental_data?': type('number').describe(
    'Income tax paid supplemental data',
  ),
}).describe('Supplemental data')

export type CashFlowDataSupplementalData = typeof CashFlowDataSupplementalDataSchema.infer

export const CashFlowDataForeignAndDomesticSalesSchema = type({
  'foreign_sales?': type('number').describe('Foreign sales'),
  'domestic_sales?': type('number').describe('Domestic sales'),
  'adjusted_geography_segment_data?': type('number').describe('Adjusted geography segment data'),
}).describe('Foreign and domestic sales')

export type CashFlowDataForeignAndDomesticSales =
  typeof CashFlowDataForeignAndDomesticSalesSchema.infer

export const CashFlowDataCashPositionSchema = type({
  'beginning_cash_position?': type('number').describe('Beginning cash position'),
  'end_cash_position?': type('number').describe('End cash position'),
  'changes_in_cash?': type('number').describe('Changes in cash'),
  'other_cash_adjustment_outside_change_in_cash?': type('number').describe(
    'Other cash adjustment outside change in cash',
  ),
  'other_cash_adjustment_inside_change_in_cash?': type('number').describe(
    'Other cash adjustment inside change in cash',
  ),
  'effect_of_exchange_rate_changes?': type('number').describe('Effect of exchange rate changes'),
}).describe('Cash position')

export type CashFlowDataCashPosition = typeof CashFlowDataCashPositionSchema.infer

export const CashFlowDataDirectMethodCashFlowSchema = type({
  'classes_of_cash_receipts_from_operating_activities?': type('number').describe(
    'Classes of cash receipts from operating activities',
  ),
  'other_cash_receipts_from_operating_activities?': type('number').describe(
    'Other cash receipts from operating activities',
  ),
  'receipts_from_government_grants?': type('number').describe('Receipts from government grants'),
  'receipts_from_customers?': type('number').describe('Receipts from customers'),
  'classes_of_cash_payments?': type('number').describe('Classes of cash payments'),
  'other_cash_payments_from_operating_activities?': type('number').describe(
    'Other cash payments from operating activities',
  ),
  'payments_on_behalf_of_employees?': type('number').describe('Payments on behalf of employees'),
  'payments_to_suppliers_for_goods_and_services?': type('number').describe(
    'Payments to suppliers for goods and services',
  ),
}).describe('Direct method cash flow')

export type CashFlowDataDirectMethodCashFlow = typeof CashFlowDataDirectMethodCashFlowSchema.infer

export const CashFlowDataSchema = type({
  fiscal_date: type('string').describe('Date of fiscal period ending'),
  'year?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Year of the cash flow statement'),
  'cash_flow_from_operating_activities?': CashFlowDataCashFlowFromOperatingActivitiesSchema,
  'cash_flow_from_investing_activities?': CashFlowDataCashFlowFromInvestingActivitiesSchema,
  'cash_flow_from_financing_activities?': CashFlowDataCashFlowFromFinancingActivitiesSchema,
  'supplemental_data?': CashFlowDataSupplementalDataSchema,
  'foreign_and_domestic_sales?': CashFlowDataForeignAndDomesticSalesSchema,
  'cash_position?': CashFlowDataCashPositionSchema,
  'direct_method_cash_flow?': CashFlowDataDirectMethodCashFlowSchema,
}).describe('CashFlowData represents cash flow data for a specific fiscal date')

export type CashFlowData = typeof CashFlowDataSchema.infer

export const CashFlowStructOperatingActivitiesSchema = type({
  'net_income?': type('number').describe(
    'Returns net income (NI). Calculated as sales minus cost of goods sold',
  ),
  'depreciation?': type('number').describe('Represents depreciation and amortization measure'),
  'deferred_taxes?': type('number').describe(
    'Stands for taxes that are owed but are not due to be paid until a future date',
  ),
  'stock_based_compensation?': type('number').describe(
    'Refers to share-based compensation as the way of paying employees, executives, and directors of a company with equity in the business',
  ),
  'other_non_cash_items?': type('number').describe('Represents other non-cash items'),
  'accounts_receivable?': type('number').describe(
    'Represents the balance of money due to a firm for goods or services delivered or used but not yet paid for by customers',
  ),
  'accounts_payable?': type('number').describe(
    'Refers to an account within the general ledger that represents an obligation to pay off a short-term debt to creditors or suppliers',
  ),
  'other_assets_liabilities?': type('number').describe(
    'Represents cumulative changes in inventory, other current assets, other current liabilities, and other working capital',
  ),
  'operating_cash_flow?': type('number').describe(
    "Returns operating cash flow (OCF) measure representing a total amount of cash generated by company's normal business operations",
  ),
}).describe('Operating activities section')

export type CashFlowStructOperatingActivities = typeof CashFlowStructOperatingActivitiesSchema.infer

export const CashFlowStructInvestingActivitiesSchema = type({
  'capital_expenditures?': type('number').describe(
    'Capital expenditures (CapEx) are funds used by a company to acquire, upgrade, and maintain physical assets (PPE)',
  ),
  'net_intangibles?': type('number').describe('Represents purchase of a not physical asset'),
  'net_acquisitions?': type('number').describe(
    'Refers to net amount of business purchase and sale',
  ),
  'purchase_of_investments?': type('number').describe(
    'Represents how much money has been used in making investments, including purchases of physical assets, investments in securities',
  ),
  'sale_of_investments?': type('number').describe(
    'Represents how much money has been generated from the sale of securities or assets',
  ),
  'other_investing_activity?': type('number').describe('Represents other investing activity'),
  'investing_cash_flow?': type('number').describe(
    'Returns total amount of cash flow used in investments',
  ),
}).describe('Investing activities section')

export type CashFlowStructInvestingActivities = typeof CashFlowStructInvestingActivitiesSchema.infer

export const CashFlowStructFinancingActivitiesSchema = type({
  'long_term_debt_issuance?': type('number').describe(
    'Refers to the issuance of any financial obligations that extend beyond a 12 months period',
  ),
  'long_term_debt_payments?': type('number').describe(
    'Refers to the payments of any financial obligations that extend beyond a 12 months period',
  ),
  'short_term_debt_issuance?': type('number').describe(
    'Refers to the issuance of any financial obligations that are expected to be paid off within a year',
  ),
  'common_stock_issuance?': type('number').describe(
    'Represents a transaction whereby a company issues its own shares to the marketplace',
  ),
  'common_stock_repurchase?': type('number').describe(
    'Represents a transaction whereby a company buys back its own shares from the marketplace',
  ),
  'common_dividends?': type('number').describe(
    'Returns value of payment doled out by a company to its stockholders in the form of periodic distributions of cash',
  ),
  'other_financing_charges?': type('number').describe('Represents other financing charges'),
  'financing_cash_flow?': type('number').describe(
    'Returns cash flow from financing activities (CFF), which shows the net flows of cash that are used to fund the company',
  ),
}).describe('Financing activities section')

export type CashFlowStructFinancingActivities = typeof CashFlowStructFinancingActivitiesSchema.infer

export const CashFlowStructSchema = type({
  fiscal_date: type('string').describe('Date of fiscal period ending'),
  'quarter?': type('string').describe('Fiscal quarter. Visible when `&period=quarterly`'),
  'year?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Fiscal year'),
  'operating_activities?': CashFlowStructOperatingActivitiesSchema,
  'investing_activities?': CashFlowStructInvestingActivitiesSchema,
  'financing_activities?': CashFlowStructFinancingActivitiesSchema,
  'end_cash_position?': type('number').describe(
    'Returns the amount of cash a company has when adding the change in cash and beginning cash balance for the current fiscal period',
  ),
  'income_tax_paid?': type('number').describe('Refers to supplemental data about income tax paid'),
  'interest_paid?': type('number').describe('Refers to supplemental data about interest paid'),
  'free_cash_flow?': type('number').describe(
    'Represents the cash a company generates after accounting for cash outflows to support operations and maintain its capital assets',
  ),
})

export type CashFlowStruct = typeof CashFlowStructSchema.infer

export const CommoditiesResponseItemSchema = type({
  symbol: type('string').describe(
    'Currency pair according to ISO 4217 standard codes with slash(/) delimiter',
  ),
  name: type('string').describe('Full name of the instrument'),
  category: type('string').describe('Category of commodity'),
  description: type('string').describe('Short description of the commodity'),
}).describe('CommoditiesResponseItem represents details of a commodity')

export type CommoditiesResponseItem = typeof CommoditiesResponseItemSchema.infer

export const CountryResponseItemSchema = type({
  iso2: type('string').describe('Two-letter country code defined in ISO 3166'),
  iso3: type('string').describe('Three-letter country code defined in ISO 3166'),
  numeric: type('string').describe('Numeric country code defined in ISO 3166'),
  name: type('string').describe('The full name of country'),
  official_name: type('string').describe('Official name of country'),
  capital: type('string').describe('Capital of country'),
  currency: type('string').describe('Currency of country'),
}).describe('CountryResponseItem represents details of a country')

export type CountryResponseItem = typeof CountryResponseItemSchema.infer

export const CrossListingsItemSchema = type({
  symbol: type('string').describe('Ticker symbol of instrument'),
  name: type('string').describe('Name of symbol'),
  exchange: type('string').describe('Exchange where instrument is traded'),
  mic_code: type('string').describe('Market identifier code (MIC) under ISO 10383 standard'),
}).describe('Represents details of a cross listing')

export type CrossListingsItem = typeof CrossListingsItemSchema.infer

export const CrossListingsResultSchema = type({
  count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of cross listings found'),
  list: type(CrossListingsItemSchema).array().describe('List of cross listings'),
}).describe('Represents the result of cross listings')

export type CrossListingsResult = typeof CrossListingsResultSchema.infer

export const CrossMetaSchema = type({
  base_instrument: type('string').describe('Base instrument symbol'),
  base_currency: type('string').describe('Base currency'),
  base_exchange: type('string').describe('Base exchange'),
  interval: type('string').describe('Interval between two consecutive points in time series'),
  quote_instrument: type('string').describe('Quote instrument symbol'),
  quote_currency: type('string').describe('Quote currency'),
  quote_exchange: type('string').describe('Quote exchange'),
}).describe('Json object with request general information')

export type CrossMeta = typeof CrossMetaSchema.infer

export const CryptocurrencyExchangesResponseItemSchema = type({
  name: type('string').describe('Name of cryptocurrency exchange'),
})

export type CryptocurrencyExchangesResponseItem =
  typeof CryptocurrencyExchangesResponseItemSchema.infer

export const CryptocurrencyResponseItemSchema = type({
  symbol: type('string').describe('Cryptocurrency pair codes with slash(/) delimiter'),
  available_exchanges: type('string[]').describe(
    'List of exchanges where the cryptocurrency is available',
  ),
  currency_base: type('string').describe('Base currency of the cryptocurrency pair'),
  currency_quote: type('string').describe('Quote currency of the cryptocurrency pair'),
}).describe('CryptocurrencyResponseItem represents details of a cryptocurrency')

export type CryptocurrencyResponseItem = typeof CryptocurrencyResponseItemSchema.infer

export const DirectHolderItemSchema = type({
  entity_name: type('string').describe('Refers to the legal name of the institution'),
  'date_reported?': type('string').describe('Refers to date reported'),
  'shares?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Refers to the number of shares owned'),
  'value?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Total value of shares owned, calculated by multiplying `shares` by the current price',
    ),
  'percent_held?': type('number').describe(
    'Represents the percentage of shares outstanding that are owned by the financial institution',
  ),
})

export type DirectHolderItem = typeof DirectHolderItemSchema.infer

export const DividendsCalendarItemSchema = type({
  'symbol?': type('string').describe('Ticker symbol of instrument'),
  'mic_code?': type('string').describe('Market identifier code (MIC) under ISO 10383 standard'),
  'exchange?': type('string').describe('Exchange where instrument is traded'),
  ex_date: type('string').describe('Stands for the ex date'),
  amount: type('number').describe('Dividend payment amount'),
}).describe('DividendsCalendarItem represents details of a dividend')

export type DividendsCalendarItem = typeof DividendsCalendarItemSchema.infer

export const ETFsListResponseItemSchema = type({
  symbol: type('string').describe('Instrument symbol (ticker)'),
  name: type('string').describe('Full name of the fund'),
  country: type('string').describe('Country of fund incorporation'),
  mic_code: type('string').describe('Market identifier code (MIC) under ISO 10383 standard'),
  fund_family: type('string').describe('Investment company that manages the fund'),
  fund_type: type('string').describe('Type of fund'),
})

export type ETFsListResponseItem = typeof ETFsListResponseItemSchema.infer

export const EarningsItemSchema = type({
  date: type('string').describe('Date of earning release'),
  'time?': type('string').describe(
    'Time of earning release, can be either of the following values: `Pre Market`, `After Hours`, `Time Not Supplied`',
  ),
  'eps_estimate?': type('number').describe('Analyst estimate of the future company earning'),
  'eps_actual?': type('number').describe('Actual value of reported earning'),
  'difference?': type('number').describe('Delta between `eps_actual` and `eps_estimate`'),
  'surprise_prc?': type('number').describe(
    'Surprise in the percentage of the `eps_actual` related to `eps_estimate`',
  ),
})

export type EarningsItem = typeof EarningsItemSchema.infer

export const EdgarFilingFileSchema = type({
  name: type('string').describe('File name'),
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('File size'),
  type: type('string').describe('File type'),
  url: type('string').describe('File full url'),
}).describe('Filing file object')

export type EdgarFilingFile = typeof EdgarFilingFileSchema.infer

export const EdgarFilingValueSchema = type({
  cik: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('CIK code'),
  filed_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Filing date in UNIX timestamp'),
  'files?': type(EdgarFilingFileSchema).array().describe('Filing files'),
  filing_url: type('string').describe('Full URL of the filing'),
  form_type: type('string').describe('Filing form type'),
  ticker: type('string[]').describe('Ticker symbols associated with the filing'),
}).describe('Filing value object')

export type EdgarFilingValue = typeof EdgarFilingValueSchema.infer

export const EtfResponseItemAccessSchema = type({
  global: type('string').describe('Level of access to the symbol'),
  plan: type('string').describe('The individual plan name for the symbol'),
  plan_business: type('string').describe('The business plan name for the symbol'),
}).describe('Info on which plan symbol is available (displayed then `show_plan` is `true`)')

export type EtfResponseItemAccess = typeof EtfResponseItemAccessSchema.infer

export const EtfResponseItemSchema = type({
  symbol: type('string').describe('Instrument symbol (ticker)'),
  name: type('string').describe('Full name of the ETF'),
  currency: type('string').describe('Currency of the ETF according to the ISO 4217 standard'),
  exchange: type('string').describe('Exchange where the ETF is traded'),
  mic_code: type('string').describe('Market identifier code (MIC) under ISO 10383 standard'),
  country: type('string').describe('Country where the ETF is located'),
  figi_code: type('string').describe('Financial instrument global identifier (FIGI)'),
  cfi_code: type('string').describe('Classification of Financial Instruments (CFI)'),
  isin: type('string').describe(
    'International securities identification number (ISIN). Available with the <a href="https://twelvedata.com/account/add-ons">ISIN Data add-on</a>.',
  ),
  cusip: type('string').describe(
    'A unique nine-character alphanumeric code used to identify financial securities, ensuring accurate data retrieval for the specified asset. Available with the <a href="https://twelvedata.com/account/add-ons">CUSIP Data add-on</a>.',
  ),
  'access?': EtfResponseItemAccessSchema,
}).describe('EtfResponseItem represents details of an ETF')

export type EtfResponseItem = typeof EtfResponseItemSchema.infer

export const ExchangeScheduleSessionSchema = type({
  open_time: type('string').describe('Opening time of the session'),
  close_time: type('string').describe('Closing time of the session'),
  session_name: type('string').describe('Name of the session'),
  session_type: type('string').describe('Type of the session'),
}).describe('ExchangeScheduleSession represents a trading session')

export type ExchangeScheduleSession = typeof ExchangeScheduleSessionSchema.infer

export const ExchangeScheduleResponseItemSchema = type({
  title: type('string').describe('Official name of exchange'),
  name: type('string').describe('Name of exchange'),
  code: type('string').describe('Market identifier code (MIC) under ISO 10383 standard'),
  country: type('string').describe('Country to which stock exchange belongs to'),
  time_zone: type('string').describe('Time zone where exchange is located'),
  sessions: type(ExchangeScheduleSessionSchema).array().describe('Exchange trading hours'),
}).describe('ExchangeScheduleResponseItem represents details of an exchange schedule')

export type ExchangeScheduleResponseItem = typeof ExchangeScheduleResponseItemSchema.infer

export const ExchangesResponseItemAccessSchema = type({
  global: type('string').describe('Level of access to the symbol'),
  plan: type('string').describe('The individual plan name for the symbol'),
  plan_business: type('string').describe('The business plan name for the symbol'),
}).describe('Info on which plan symbol is available (displayed then `show_plan` is `true`)')

export type ExchangesResponseItemAccess = typeof ExchangesResponseItemAccessSchema.infer

export const ExchangesResponseItemSchema = type({
  title: type('string').describe('Title of exchange'),
  name: type('string').describe('Name of exchange'),
  code: type('string').describe('Market identifier code (MIC) under ISO 10383 standard'),
  country: type('string').describe('Country to which stock exchange belongs to'),
  timezone: type('string').describe('Time zone where exchange is located'),
  'access?': ExchangesResponseItemAccessSchema,
}).describe('ExchangesResponseItem represents details of an exchange')

export type ExchangesResponseItem = typeof ExchangesResponseItemSchema.infer

export const ForexResponseItemSchema = type({
  symbol: type('string').describe(
    'Currency pair according to ISO 4217 standard codes with slash(/) delimiter',
  ),
  currency_group: type('string').describe(
    'Group to which currency pair belongs to, could be: Major, Minor, Exotic and Exotic-Cross',
  ),
  currency_base: type('string').describe('Base currency name according to ISO 4217 standard'),
  currency_quote: type('string').describe('Quote currency name according to ISO 4217 standard'),
}).describe('ForexResponseItem represents details of a forex pair')

export type ForexResponseItem = typeof ForexResponseItemSchema.infer

export const FundHolderItemSchema = type({
  entity_name: type('string').describe('Refers to the legal name of the institution'),
  'date_reported?': type('string').describe('Refers to date reported'),
  'shares?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Refers to the number of shares owned'),
  'value?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Total value of shares owned, calculated by multiplying `shares` by the current price',
    ),
  'percent_held?': type('number').describe(
    'Represents the percentage of shares outstanding that are owned by the financial institution',
  ),
})

export type FundHolderItem = typeof FundHolderItemSchema.infer

export const FundResponseItemSchema = type({
  symbol: type('string').describe('Instrument symbol (ticker)'),
  name: type('string').describe('Full name of the fund'),
  country: type('string').describe('Country where the fund is located'),
  currency: type('string').describe('Currency of the fund according to the ISO 4217 standard'),
  exchange: type('string').describe('Exchange where the fund is traded'),
  mic_code: type('string').describe('Market identifier code (MIC) under ISO 10383 standard'),
  type: type('string').describe('Type of the fund'),
  figi_code: type('string').describe('Financial instrument global identifier (FIGI)'),
  cfi_code: type('string').describe('Classification of Financial Instruments (CFI)'),
  isin: type('string').describe(
    'International securities identification number (ISIN). Available with the <a href="https://twelvedata.com/account/add-ons">ISIN Data add-on</a>.',
  ),
  cusip: type('string').describe(
    'A unique nine-character alphanumeric code used to identify financial securities, ensuring accurate data retrieval for the specified asset. Available with the <a href="https://twelvedata.com/account/add-ons">CUSIP Data add-on</a>.',
  ),
  'access?': EtfResponseItemAccessSchema,
}).describe('FundResponseItem represents details of a fund')

export type FundResponseItem = typeof FundResponseItemSchema.infer

export const GetAssetsResponseItemSchema = type({
  code: type('string').describe('Currency code'),
  'description?': type('string').describe('Description of the asset'),
  'icon?': type('string').describe('Icon of the asset'),
  mic_code: type('string').describe(
    'Market identifier code, e.g. DIGITAL_CURRENCY, PHYSICAL_CURRENCY, etc.',
  ),
  'symbol?': type('string').describe('Currency symbol'),
})

export type GetAssetsResponseItem = typeof GetAssetsResponseItemSchema.infer

export const IncomeStatementBlockOperatingExpenseSchema = type({
  'research_and_development?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Refers to research & development (R&D) expenses'),
  'selling_general_and_administrative?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Refers to selling, general and administrative (SG&A) expenses'),
  'other_operating_expenses?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Refers to other operating expenses'),
}).describe('Operating expense details')

export type IncomeStatementBlockOperatingExpense =
  typeof IncomeStatementBlockOperatingExpenseSchema.infer

export const IncomeStatementBlockNonOperatingInterestSchema = type({
  'income?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Refers to non-operating interest income'),
  'expense?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Refers to non-operating interest expense'),
}).describe('Non-operating interest details')

export type IncomeStatementBlockNonOperatingInterest =
  typeof IncomeStatementBlockNonOperatingInterestSchema.infer

export const IncomeStatementBlockSchema = type({
  fiscal_date: type('string').describe('Date of fiscal period ending'),
  'quarter?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Fiscal quarter. Visible when `&period=quarterly`'),
  'year?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Fiscal year'),
  'sales?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Refers to total reported revenue'),
  'cost_of_goods?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Refers to cost of revenue'),
  'gross_profit?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Refers to net gross profit: `sales` - `cost_of_goods`'),
  'operating_expense?': IncomeStatementBlockOperatingExpenseSchema,
  'operating_income?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Refers to net operating income: `gross_profit` - `research_and_development` - `selling_general_and_administrative`',
    ),
  'non_operating_interest?': IncomeStatementBlockNonOperatingInterestSchema,
  'other_income_expense?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Refers to other incomes or expenses'),
  'pretax_income?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Refers to earnings before tax: `operating_income` + `net_non_operating_interest` - `other_income_expense`',
    ),
  'income_tax?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Refers to a tax provision'),
  'net_income?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Refers to net income: `pretax_income` - `income_tax`'),
  'eps_basic?': type('number').describe('Refers to earnings per share (EPS)'),
  'eps_diluted?': type('number').describe('Refers to diluted earnings per share (EPS)'),
  'basic_shares_outstanding?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Refers for the shares outstanding held by all its shareholders'),
  'diluted_shares_outstanding?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Refers to the total number of shares a company would have if all dilutive securities were exercised and converted into shares',
    ),
  'ebit?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Refers to earnings before interest and taxes (EBIT) measure'),
  'ebitda?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Refers to EBITDA (earnings before interest, taxes, depreciation, and amortization) measure',
    ),
  'net_income_continuous_operations?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Refers to the after-tax earnings that a business has generated from its operational activities',
    ),
  'minority_interests?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Refers to amount of minority interests paid out'),
  'preferred_stock_dividends?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe("Refers to dividend that is allocated to and paid on a company's preferred shares"),
})

export type IncomeStatementBlock = typeof IncomeStatementBlockSchema.infer

export const IncomeStatementItemRevenueSchema = type({
  'total_revenue?': type('number').describe('Total revenue'),
  'operating_revenue?': type('number').describe('Operating revenue'),
}).describe('Revenue information')

export type IncomeStatementItemRevenue = typeof IncomeStatementItemRevenueSchema.infer

export const IncomeStatementItemGrossProfitCostOfRevenueSchema = type({
  'cost_of_revenue_value?': type('number').describe('Cost of revenue value'),
  'excise_taxes?': type('number').describe('Excise taxes'),
  'reconciled_cost_of_revenue?': type('number').describe('Reconciled cost of revenue'),
}).describe('Cost of revenue information')

export type IncomeStatementItemGrossProfitCostOfRevenue =
  typeof IncomeStatementItemGrossProfitCostOfRevenueSchema.infer

export const IncomeStatementItemGrossProfitSchema = type({
  'gross_profit_value?': type('number').describe('Gross profit value'),
  'cost_of_revenue?': IncomeStatementItemGrossProfitCostOfRevenueSchema,
}).describe('Gross profit information')

export type IncomeStatementItemGrossProfit = typeof IncomeStatementItemGrossProfitSchema.infer

export const IncomeStatementItemOperatingIncomeSchema = type({
  'operating_income_value?': type('number').describe('Operating income value'),
  'total_operating_income_as_reported?': type('number').describe(
    'Total operating income as reported',
  ),
  'operating_expense?': type('number').describe('Operating expense'),
  'other_operating_expenses?': type('number').describe('Other operating expenses'),
  'total_expenses?': type('number').describe('Total expenses'),
}).describe('Operating income information')

export type IncomeStatementItemOperatingIncome =
  typeof IncomeStatementItemOperatingIncomeSchema.infer

export const IncomeStatementItemNetIncomeSchema = type({
  'net_income_value?': type('number').describe('Net income value'),
  'net_income_common_stockholders?': type('number').describe('Net income common stockholders'),
  'net_income_including_noncontrolling_interests?': type('number').describe(
    'Net income including noncontrolling interests',
  ),
  'net_income_from_tax_loss_carryforward?': type('number').describe(
    'Net income from tax loss carryforward',
  ),
  'net_income_extraordinary?': type('number').describe('Net income extraordinary'),
  'net_income_discontinuous_operations?': type('number').describe(
    'Net income discontinuous operations',
  ),
  'net_income_continuous_operations?': type('number').describe('Net income continuous operations'),
  'net_income_from_continuing_operation_net_minority_interest?': type('number').describe(
    'Net income from continuing operation net minority interest',
  ),
  'net_income_from_continuing_and_discontinued_operation?': type('number').describe(
    'Net income from continuing and discontinued operation',
  ),
  'normalized_income?': type('number').describe('Normalized income'),
  'minority_interests?': type('number').describe('Minority interests'),
}).describe('Net income information')

export type IncomeStatementItemNetIncome = typeof IncomeStatementItemNetIncomeSchema.infer

export const IncomeStatementItemEarningsPerShareSchema = type({
  'diluted_eps?': type('number').describe('Diluted EPS'),
  'basic_eps?': type('number').describe('Basic EPS'),
  'continuing_and_discontinued_diluted_eps?': type('number').describe(
    'Continuing and discontinued diluted EPS',
  ),
  'continuing_and_discontinued_basic_eps?': type('number').describe(
    'Continuing and discontinued basic EPS',
  ),
  'normalized_diluted_eps?': type('number').describe('Normalized diluted EPS'),
  'normalized_basic_eps?': type('number').describe('Normalized basic EPS'),
  'reported_normalized_diluted_eps?': type('number').describe('Reported normalized diluted EPS'),
  'reported_normalized_basic_eps?': type('number').describe('Reported normalized basic EPS'),
  'diluted_eps_other_gains_losses?': type('number').describe('Diluted EPS other gains losses'),
  'tax_loss_carryforward_diluted_eps?': type('number').describe(
    'Tax loss carryforward diluted EPS',
  ),
  'diluted_accounting_change?': type('number').describe('Diluted accounting change'),
  'diluted_extraordinary?': type('number').describe('Diluted extraordinary'),
  'diluted_discontinuous_operations?': type('number').describe('Diluted discontinuous operations'),
  'diluted_continuous_operations?': type('number').describe('Diluted continuous operations'),
  'basic_eps_other_gains_losses?': type('number').describe('Basic EPS other gains losses'),
  'tax_loss_carryforward_basic_eps?': type('number').describe('Tax loss carryforward basic EPS'),
  'basic_accounting_change?': type('number').describe('Basic accounting change'),
  'basic_extraordinary?': type('number').describe('Basic extraordinary'),
  'basic_discontinuous_operations?': type('number').describe('Basic discontinuous operations'),
  'basic_continuous_operations?': type('number').describe('Basic continuous operations'),
  'diluted_ni_avail_to_common_stockholders?': type('number').describe(
    'Diluted NI available to common stockholders',
  ),
  'average_dilution_earnings?': type('number').describe('Average dilution earnings'),
}).describe('Earnings per share information')

export type IncomeStatementItemEarningsPerShare =
  typeof IncomeStatementItemEarningsPerShareSchema.infer

export const IncomeStatementItemExpensesSchema = type({
  'total_expenses?': type('number').describe('Total expenses'),
  'selling_general_and_administration_expense?': type('number').describe(
    'Selling general and administration expense',
  ),
  'selling_and_marketing_expense?': type('number').describe('Selling and marketing expense'),
  'general_and_administrative_expense?': type('number').describe(
    'General and administrative expense',
  ),
  'other_general_and_administrative_expense?': type('number').describe(
    'Other general and administrative expense',
  ),
  'depreciation_amortization_depletion_income_statement?': type('number').describe(
    'Depreciation amortization depletion income statement',
  ),
  'research_and_development_expense?': type('number').describe('Research and development expense'),
  'insurance_and_claims_expense?': type('number').describe('Insurance and claims expense'),
  'rent_and_landing_fees?': type('number').describe('Rent and landing fees'),
  'salaries_and_wages_expense?': type('number').describe('Salaries and wages expense'),
  'rent_expense_supplemental?': type('number').describe('Rent expense supplemental'),
  'provision_for_doubtful_accounts?': type('number').describe('Provision for doubtful accounts'),
}).describe('Expenses information')

export type IncomeStatementItemExpenses = typeof IncomeStatementItemExpensesSchema.infer

export const IncomeStatementItemInterestIncomeAndExpenseSchema = type({
  'interest_income?': type('number').describe('Interest income'),
  'interest_expense?': type('number').describe('Interest expense'),
  'net_interest_income?': type('number').describe('Net interest income'),
  'net_non_operating_interest_income_expense?': type('number').describe(
    'Net non operating interest income expense',
  ),
  'interest_expense_non_operating?': type('number').describe('Interest expense non operating'),
  'interest_income_non_operating?': type('number').describe('Interest income non operating'),
}).describe('Interest income and expense information')

export type IncomeStatementItemInterestIncomeAndExpense =
  typeof IncomeStatementItemInterestIncomeAndExpenseSchema.infer

export const IncomeStatementItemOtherIncomeAndExpensesSchema = type({
  'other_income_expense?': type('number').describe('Other income expense'),
  'other_non_operating_income_expenses?': type('number').describe(
    'Other non operating income expenses',
  ),
  'special_income_charges?': type('number').describe('Special income charges'),
  'gain_on_sale_of_ppe?': type('number').describe('Gain on sale of PPE'),
  'gain_on_sale_of_business?': type('number').describe('Gain on sale of business'),
  'gain_on_sale_of_security?': type('number').describe('Gain on sale of security'),
  'other_special_charges?': type('number').describe('Other special charges'),
  'write_off?': type('number').describe('Write off'),
  'impairment_of_capital_assets?': type('number').describe('Impairment of capital assets'),
  'restructuring_and_merger_acquisition?': type('number').describe(
    'Restructuring and merger acquisition',
  ),
  'securities_amortization?': type('number').describe('Securities amortization'),
  'earnings_from_equity_interest?': type('number').describe('Earnings from equity interest'),
  'earnings_from_equity_interest_net_of_tax?': type('number').describe(
    'Earnings from equity interest net of tax',
  ),
  'total_other_finance_cost?': type('number').describe('Total other finance cost'),
}).describe('Other income and expenses information')

export type IncomeStatementItemOtherIncomeAndExpenses =
  typeof IncomeStatementItemOtherIncomeAndExpensesSchema.infer

export const IncomeStatementItemTaxesSchema = type({
  'tax_provision?': type('number').describe('Tax provision'),
  'tax_effect_of_unusual_items?': type('number').describe('Tax effect of unusual items'),
  'tax_rate_for_calculations?': type('number').describe('Tax rate for calculations'),
  'other_taxes?': type('number').describe('Other taxes'),
}).describe('Taxes information')

export type IncomeStatementItemTaxes = typeof IncomeStatementItemTaxesSchema.infer

export const IncomeStatementItemDepreciationAndAmortizationSchema = type({
  'depreciation_amortization_depletion?': type('number').describe(
    'Depreciation amortization depletion',
  ),
  'amortization_of_intangibles?': type('number').describe('Amortization of intangibles'),
  'depreciation?': type('number').describe('Depreciation'),
  'amortization?': type('number').describe('Amortization'),
  'depletion?': type('number').describe('Depletion'),
  'depreciation_and_amortization_in_income_statement?': type('number').describe(
    'Depreciation and amortization in income statement',
  ),
}).describe('Depreciation and amortization information')

export type IncomeStatementItemDepreciationAndAmortization =
  typeof IncomeStatementItemDepreciationAndAmortizationSchema.infer

export const IncomeStatementItemEbitdaSchema = type({
  'ebitda_value?': type('number').describe('EBITDA value'),
  'normalized_ebitda_value?': type('number').describe('Normalized EBITDA value'),
  'ebit_value?': type('number').describe('EBIT value'),
}).describe('EBITDA information')

export type IncomeStatementItemEbitda = typeof IncomeStatementItemEbitdaSchema.infer

export const IncomeStatementItemDividendsAndSharesSchema = type({
  'dividend_per_share?': type('number').describe('Dividend per share'),
  'diluted_average_shares?': type('number').describe('Diluted average shares'),
  'basic_average_shares?': type('number').describe('Basic average shares'),
  'preferred_stock_dividends?': type('number').describe('Preferred stock dividends'),
  'other_under_preferred_stock_dividend?': type('number').describe(
    'Other under preferred stock dividend',
  ),
}).describe('Dividends and shares information')

export type IncomeStatementItemDividendsAndShares =
  typeof IncomeStatementItemDividendsAndSharesSchema.infer

export const IncomeStatementItemUnusualItemsSchema = type({
  'total_unusual_items?': type('number').describe('Total unusual items'),
  'total_unusual_items_excluding_goodwill?': type('number').describe(
    'Total unusual items excluding goodwill',
  ),
}).describe('Unusual items information')

export type IncomeStatementItemUnusualItems = typeof IncomeStatementItemUnusualItemsSchema.infer

export const IncomeStatementItemDepreciationSchema = type({
  'reconciled_depreciation?': type('number').describe('Reconciled depreciation'),
}).describe('Depreciation information')

export type IncomeStatementItemDepreciation = typeof IncomeStatementItemDepreciationSchema.infer

export const IncomeStatementItemPretaxIncomeSchema = type({
  'pretax_income_value?': type('number').describe('Pretax income value'),
}).describe('Pretax income information')

export type IncomeStatementItemPretaxIncome = typeof IncomeStatementItemPretaxIncomeSchema.infer

export const IncomeStatementItemSpecialIncomeChargesSchema = type({
  'special_income_charges_value?': type('number').describe('Special income charges value'),
}).describe('Special income charges information')

export type IncomeStatementItemSpecialIncomeCharges =
  typeof IncomeStatementItemSpecialIncomeChargesSchema.infer

export const IncomeStatementItemSchema = type({
  fiscal_date: type('string').describe('Date of fiscal period ending'),
  year: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Fiscal year'),
  'revenue?': IncomeStatementItemRevenueSchema,
  'gross_profit?': IncomeStatementItemGrossProfitSchema,
  'operating_income?': IncomeStatementItemOperatingIncomeSchema,
  'net_income?': IncomeStatementItemNetIncomeSchema,
  'earnings_per_share?': IncomeStatementItemEarningsPerShareSchema,
  'expenses?': IncomeStatementItemExpensesSchema,
  'interest_income_and_expense?': IncomeStatementItemInterestIncomeAndExpenseSchema,
  'other_income_and_expenses?': IncomeStatementItemOtherIncomeAndExpensesSchema,
  'taxes?': IncomeStatementItemTaxesSchema,
  'depreciation_and_amortization?': IncomeStatementItemDepreciationAndAmortizationSchema,
  'ebitda?': IncomeStatementItemEbitdaSchema,
  'dividends_and_shares?': IncomeStatementItemDividendsAndSharesSchema,
  'unusual_items?': IncomeStatementItemUnusualItemsSchema,
  'depreciation?': IncomeStatementItemDepreciationSchema,
  'pretax_income?': IncomeStatementItemPretaxIncomeSchema,
  'special_income_charges?': IncomeStatementItemSpecialIncomeChargesSchema,
}).describe('IncomeStatementItem represents a single income statement record')

export type IncomeStatementItem = typeof IncomeStatementItemSchema.infer

export const IndexSchema = type({
  'country?': 'string',
  'currency?': 'string',
  'exchange?': 'string',
  'mic_code?': 'string',
  'name?': 'string',
  'symbol?': 'string',
}).describe('Indices info')

export type Index = typeof IndexSchema.infer

export const InstitutionalHolderItemSchema = type({
  entity_name: type('string').describe('Refers to the legal name of the institution'),
  'date_reported?': type('string').describe('Refers to date reported'),
  'shares?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Refers to the number of shares owned'),
  'value?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Total value of shares owned, calculated by multiplying `shares` by the current price',
    ),
  'percent_held?': type('number').describe(
    'Represents the percentage of shares outstanding that are owned by the financial institution',
  ),
})

export type InstitutionalHolderItem = typeof InstitutionalHolderItemSchema.infer

export const LastChangeResponseItemSchema = type({
  symbol: type('string').describe('Ticker of the company'),
  mic_code: type('string').describe('Market Identifier Code (MIC) under ISO 10383 standard'),
  last_change: type('string').describe(
    'The date and time of last changes, in `2006-01-02 15:04:05` format',
  ),
})

export type LastChangeResponseItem = typeof LastChangeResponseItemSchema.infer

export const MarketMoversResponseValueSchema = type({
  symbol: type('string').describe('The exchange symbol ticker'),
  name: type('string').describe('The official name of the instrument'),
  'exchange?': type('string').describe('Exchange where instrument is traded'),
  'mic_code?': type('string').describe('Market identifier code (MIC) under ISO 10383 standard'),
  datetime: type('string').describe('The last updated datetime timestamp'),
  last: type('number').describe('The latest available price for the symbol today'),
  high: type('number').describe('The highest price for the symbol today'),
  low: type('number').describe('The lowest price for the symbol today'),
  volume: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The trading volume of the symbol today'),
  change: type('number').describe('The value of the change since the previous day'),
  percent_change: type('number').describe('The percentage change since the previous day'),
})

export type MarketMoversResponseValue = typeof MarketMoversResponseValueSchema.infer

export const MarketMoversResponseBodySchema = type({
  values: type(MarketMoversResponseValueSchema).array().describe('Market movers list'),
  status: type('string').describe('Response status'),
})

export type MarketMoversResponseBody = typeof MarketMoversResponseBodySchema.infer

export const MarketStateResponseItemSchema = type({
  name: type('string').describe('The full name of exchange'),
  code: type('string').describe('Market identifier code (MIC) under ISO 10383 standard'),
  country: type('string').describe('Country where the exchange is located'),
  is_market_open: type('boolean').describe('Indicates if the market is currently open'),
  time_after_open: type('string').describe(
    'Time after market opening in <code>HH:MM:SS</code> format; if currently closed - returns <code>00:00:00</code>',
  ),
  time_to_open: type('string').describe(
    'Time to market opening in <code>HH:MM:SS</code> format; if currently open - returns <code>00:00:00</code>',
  ),
  time_to_close: type('string').describe(
    'Time to market closing in <code>HH:MM:SS</code> format; if currently closed - returns <code>00:00:00</code>',
  ),
})

export type MarketStateResponseItem = typeof MarketStateResponseItemSchema.infer

export const MoneyMarketFundsListResponseListItemSchema = type({
  symbol: type('string').describe('Fund symbol (ISIN or ticker)'),
  name: type('string').describe('Fund name'),
  'currency?': type('string').describe('Currency in which the fund is denominated'),
  'share_class?': type('string').describe('Share class'),
  'fund_family?': type('string').describe('Investment company family that manages the fund'),
  'fund_type?': type('string').describe('Type of fund'),
  'regulatory_structure?': type('string').describe('Regulatory structure'),
  'domicile?': type('string').describe('Country of fund domicile (ISO 3166-1 alpha-2 code)'),
  'issuing_company?': type('string').describe('Company that issues the fund'),
})

export type MoneyMarketFundsListResponseListItem =
  typeof MoneyMarketFundsListResponseListItemSchema.infer

export const MoneyMarketFundsWorldResponseItemSummarySchema = type({
  'symbol?': type('string').describe('Fund symbol (ISIN or ticker)'),
  'name?': type('string').describe('Fund name'),
  'currency?': type('string').describe('Currency in which the fund is denominated'),
  'share_class?': type('string').describe('Share class'),
  'fund_type?': type('string').describe('Type of fund'),
  'total_fund_size_millions?': type('number').describe('Total fund size in millions'),
  'daily_factor?': type('number').describe('Daily distribution factor'),
  'daily_liquidity_pct_nav?': type('number').describe('Daily liquid assets as a percentage of NAV'),
  'weekly_liquidity_pct_nav?': type('number').describe(
    'Weekly liquid assets as a percentage of NAV',
  ),
  'wam_days?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Weighted average maturity in days'),
  'wal_days?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Weighted average life in days'),
  'daily_netflows?': type('number').describe('Daily net flows'),
  'as_of_date?': type('string').describe('Date the snapshot data is as of'),
  'fund_overview?': type('string').describe('Fund overview text'),
  'nav?': type('number').describe('Net asset value'),
  'yield_1m?': type('number').describe('1-month yield'),
  'yield_3m?': type('number').describe('3-month yield'),
  'yield_6m?': type('number').describe('6-month yield'),
  'yield_1y?': type('number').describe('1-year yield'),
}).describe('Fund identity and screener metrics')

export type MoneyMarketFundsWorldResponseItemSummary =
  typeof MoneyMarketFundsWorldResponseItemSummarySchema.infer

export const MoneyMarketFundsWorldResponseItemSchema = type({
  summary: MoneyMarketFundsWorldResponseItemSummarySchema,
  'key_facts?': type({ '[string]': type({}) }).describe(
    'Key facts about the fund. Contents vary by fund and source document.',
  ),
  'risk_indicator?': type({ '[string]': type({}) }).describe(
    'Risk indicator details. Contents vary by fund and source document.',
  ),
  'key_risks?': type('string[]').describe(
    'Key risks of the fund. Contents vary by fund and source document.',
  ),
})

export type MoneyMarketFundsWorldResponseItem = typeof MoneyMarketFundsWorldResponseItemSchema.infer

export const MutualFundsListResponseListItemSchema = type({
  symbol: type('string').describe('Fund symbol ticker'),
  name: type('string').describe('Fund name'),
  country: type('string').describe('Country of fund incorporation'),
  fund_family: type('string').describe('Investment company that manages the fund'),
  fund_type: type('string').describe('Type of fund'),
  'performance_rating?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Performance rating from `0` to `5`'),
  'risk_rating?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Risk rating from `0` to `5`'),
  currency: type('string').describe('Currency code in which the fund is denominated'),
  exchange: type('string').describe('Exchange name where the fund is listed'),
  mic_code: type('string').describe('Market identifier code (MIC) under ISO 10383 standard'),
})

export type MutualFundsListResponseListItem = typeof MutualFundsListResponseListItemSchema.infer

export const OptionSideSchema = type({
  'ask?': 'number',
  'bid?': 'number',
  'change?': 'number',
  'contract_name?': 'string',
  'implied_volatility?': 'number',
  'in_the_money?': 'boolean',
  'last_price?': 'number',
  'last_trade_date?': 'string',
  'open_interest?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'option_id?': 'string',
  'percent_change?': 'number',
  'strike?': 'number',
  'volume?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type OptionSide = typeof OptionSideSchema.infer

export const PressReleaseSchema = type({
  id: type('string').describe('Press release unique identifier'),
  datetime: type('string').describe('Press release date in ISO 8601 format'),
  title: type('string').describe('Press release title'),
  body: type('string').describe('Press release body in html format'),
  'style?': type('string').describe('Custom style applied to the release'),
  'language?': type('string[]').describe('Press release language codes'),
})

export type PressRelease = typeof PressReleaseSchema.infer

export const PressReleasePaginationSchema = type({
  current_page: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Current page number'),
  per_page: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of press releases per page'),
}).describe(
  'PressReleasePagination describes the page a press releases response was taken from. It is both the\nupstream wire shape and the documented response block, so the two cannot drift apart.',
)

export type PressReleasePagination = typeof PressReleasePaginationSchema.infer

export const GetMutualFundsWorld200ResponseMutualFundCompositionMajorMarketSectorsInnerSchema =
  type({
    'sector?': type('string').describe('Sector category of a fund exposure'),
    'weight?': type('number').describe('Weight of a fund exposure in a sector'),
  })

export type GetMutualFundsWorld200ResponseMutualFundCompositionMajorMarketSectorsInner =
  typeof GetMutualFundsWorld200ResponseMutualFundCompositionMajorMarketSectorsInnerSchema.infer

export const GetMutualFundsWorld200ResponseMutualFundCompositionAssetAllocationSchema = type({
  'cash?': type('number').describe('Percentage of overall portfolio composition in cash'),
  'stocks?': type('number').describe('Percentage of overall portfolio composition in stocks'),
  'preferred_stocks?': type('number').describe(
    'Percentage of overall portfolio composition in preferred stocks',
  ),
  'convertables?': type('number').describe(
    'Percentage of overall portfolio composition in convertable securities',
  ),
  'bonds?': type('number').describe('Percentage of overall portfolio composition in bond'),
  'others?': type('number').describe(
    'Percentage of overall portfolio composition in other forms of holding',
  ),
}).describe('Asset allocation of the fund by different asset classes and their respective weights')

export type GetMutualFundsWorld200ResponseMutualFundCompositionAssetAllocation =
  typeof GetMutualFundsWorld200ResponseMutualFundCompositionAssetAllocationSchema.infer

export const GetMutualFundsWorld200ResponseMutualFundCompositionTopHoldingsInnerSchema = type({
  'symbol?': type('string').describe('Symbol ticker of a holding instrument'),
  'name?': type('string').describe('Name of a holding instrument'),
  'exchange?': type('string').describe('Exchange where instrument is traded'),
  'mic_code?': type('string').describe('Market Identifier Code (MIC) under ISO 10383 standard'),
  'weight?': type('number').describe(
    'Weight of a holding instrument in overall portfolio composition',
  ),
})

export type GetMutualFundsWorld200ResponseMutualFundCompositionTopHoldingsInner =
  typeof GetMutualFundsWorld200ResponseMutualFundCompositionTopHoldingsInnerSchema.infer

export const GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownAverageMaturitySchema =
  type({
    'fund?': type('number').describe('Average maturity of bond holding of a fund'),
    'category?': type('number').describe(
      'Average maturity of bond holding of funds in the same category',
    ),
  }).describe('Average maturity of bond holdings for the fund and its category')

export type GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownAverageMaturity =
  typeof GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownAverageMaturitySchema.infer

export const GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownAverageDurationSchema =
  type({
    'fund?': type('number').describe('Average duration of bond holding of a fund'),
    'category?': type('number').describe(
      'Average duration of bond holding of funds in the same category',
    ),
  }).describe('Average duration of bond holdings for the fund and its category')

export type GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownAverageDuration =
  typeof GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownAverageDurationSchema.infer

export const GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownCreditQualityInnerSchema =
  type({
    'grade?': type('string').describe('Rating of bond holding of a fund from AAA to below B'),
    'weight?': type('number').describe('Weight of bond holding in fund portfolio'),
  })

export type GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownCreditQualityInner =
  typeof GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownCreditQualityInnerSchema.infer

export const GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownSchema = type({
  'average_maturity?':
    GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownAverageMaturitySchema,
  'average_duration?':
    GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownAverageDurationSchema,
  'credit_quality?': type(
    GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownCreditQualityInnerSchema,
  )
    .array()
    .describe(
      'Breakdown of the fund’s bond holdings by credit rating and their respective portfolio weights',
    ),
}).describe('Breakdown of the fund’s bond holdings by maturity, duration, and credit quality')

export type GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdown =
  typeof GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownSchema.infer

export const ResponseMutualFundWorldCompositionSchema = type({
  'major_market_sectors?': type(
    GetMutualFundsWorld200ResponseMutualFundCompositionMajorMarketSectorsInnerSchema,
  )
    .array()
    .describe(
      'Breakdown of the fund’s portfolio by major industry sectors and their respective weights',
    ),
  'asset_allocation?': GetMutualFundsWorld200ResponseMutualFundCompositionAssetAllocationSchema,
  'top_holdings?': type(GetMutualFundsWorld200ResponseMutualFundCompositionTopHoldingsInnerSchema)
    .array()
    .describe(
      'Top holdings of the fund with their respective weights in the overall portfolio composition',
    ),
  'bond_breakdown?': GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownSchema,
}).describe('Mutual fund composition')

export type ResponseMutualFundWorldComposition =
  typeof ResponseMutualFundWorldCompositionSchema.infer

export const GetMutualFundsWorld200ResponseMutualFundPerformanceTrailingReturnsInnerSchema = type({
  'period?': type('string').describe('Period of trailing returns'),
  'share_class_return?': type('number').describe('Fund returns (%) generated over a given period'),
  'category_return?': type('number').describe(
    'Same category average returns (%) generated over a given period',
  ),
  'rank_in_category?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Rank of a fund in category by total returns'),
})

export type GetMutualFundsWorld200ResponseMutualFundPerformanceTrailingReturnsInner =
  typeof GetMutualFundsWorld200ResponseMutualFundPerformanceTrailingReturnsInnerSchema.infer

export const GetMutualFundsWorld200ResponseMutualFundPerformanceAnnualTotalReturnsInnerSchema =
  type({
    'year?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Year of total returns'),
    'share_class_return?': type('number').describe(
      'Fund total returns (%) generated over a given year',
    ),
    'category_return?': type('number').describe(
      'Same category average total returns (%) generated over a given year',
    ),
  })

export type GetMutualFundsWorld200ResponseMutualFundPerformanceAnnualTotalReturnsInner =
  typeof GetMutualFundsWorld200ResponseMutualFundPerformanceAnnualTotalReturnsInnerSchema.infer

export const GetMutualFundsWorld200ResponseMutualFundPerformanceQuarterlyTotalReturnsInnerSchema =
  type({
    'year?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Year of a fund quarter return'),
    'q1?': type('number').describe('Total return (%) of a fund in the first quarter'),
    'q2?': type('number').describe('Total return (%) of a fund in the second quarter'),
    'q3?': type('number').describe('Total return (%) of a fund in the third quarter'),
    'q4?': type('number').describe('Total return (%) of a fund in the fourth quarter'),
  })

export type GetMutualFundsWorld200ResponseMutualFundPerformanceQuarterlyTotalReturnsInner =
  typeof GetMutualFundsWorld200ResponseMutualFundPerformanceQuarterlyTotalReturnsInnerSchema.infer

export const GetMutualFundsWorld200ResponseMutualFundPerformanceLoadAdjustedReturnInnerSchema =
  type({
    'period?': type('string').describe('Period of a load adjusted return'),
    'return?': type('number').describe(
      "Actual return (%) an investor sees after accounting for fees and sales charges are deducted from a mutual fund's performance",
    ),
  })

export type GetMutualFundsWorld200ResponseMutualFundPerformanceLoadAdjustedReturnInner =
  typeof GetMutualFundsWorld200ResponseMutualFundPerformanceLoadAdjustedReturnInnerSchema.infer

export const ResponseMutualFundWorldPerformanceSchema = type({
  'trailing_returns?': type(
    GetMutualFundsWorld200ResponseMutualFundPerformanceTrailingReturnsInnerSchema,
  )
    .array()
    .describe('Trailing returns of the fund'),
  'annual_total_returns?': type(
    GetMutualFundsWorld200ResponseMutualFundPerformanceAnnualTotalReturnsInnerSchema,
  )
    .array()
    .describe('Annual total returns of the fund'),
  'quarterly_total_returns?': type(
    GetMutualFundsWorld200ResponseMutualFundPerformanceQuarterlyTotalReturnsInnerSchema,
  )
    .array()
    .describe('Quarterly total returns of the fund'),
  'load_adjusted_return?': type(
    GetMutualFundsWorld200ResponseMutualFundPerformanceLoadAdjustedReturnInnerSchema,
  )
    .array()
    .describe('Load adjusted return of the fund'),
}).describe('Detailed performance of a mutual fund')

export type ResponseMutualFundWorldPerformance =
  typeof ResponseMutualFundWorldPerformanceSchema.infer

export const GetMutualFundsWorld200ResponseMutualFundPurchaseInfoExpensesSchema = type({
  'expense_ratio_gross?': type('number').describe('Cost of investing in a mutual fund'),
  'expense_ratio_net?': type('number').describe(
    "Percentage of mutual fund assets steered toward a fund's operating expenses and fund management fees",
  ),
}).describe(
  'Costs associated with investing in the mutual fund, including gross and net expense ratios',
)

export type GetMutualFundsWorld200ResponseMutualFundPurchaseInfoExpenses =
  typeof GetMutualFundsWorld200ResponseMutualFundPurchaseInfoExpensesSchema.infer

export const GetMutualFundsWorld200ResponseMutualFundPurchaseInfoMinimumsSchema = type({
  'initial_investment?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Investment minimum'),
  'additional_investment?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Minimum amount of additional investment'),
  'initial_ira_investment?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Investment minimum for IRA'),
  'additional_ira_investment?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Minimum amount of additional investment for IRA'),
}).describe(
  'Minimum investment amounts required to purchase or add to the mutual fund, including IRA minimums',
)

export type GetMutualFundsWorld200ResponseMutualFundPurchaseInfoMinimums =
  typeof GetMutualFundsWorld200ResponseMutualFundPurchaseInfoMinimumsSchema.infer

export const GetMutualFundsWorld200ResponseMutualFundPurchaseInfoPricingSchema = type({
  'nav?': type('number').describe('Net Asset Value: fund value minus liabilities'),
  '12_month_low?': type('number').describe('Lowest price of the fund over the last year'),
  '12_month_high?': type('number').describe('Highest price of the fund over the last year'),
  'last_month?': type('number').describe('Fund price at the end of the last month'),
}).describe('Pricing information for the mutual fund')

export type GetMutualFundsWorld200ResponseMutualFundPurchaseInfoPricing =
  typeof GetMutualFundsWorld200ResponseMutualFundPurchaseInfoPricingSchema.infer

export const ResponseMutualFundWorldPurchaseInfoSchema = type({
  'expenses?': GetMutualFundsWorld200ResponseMutualFundPurchaseInfoExpensesSchema,
  'minimums?': GetMutualFundsWorld200ResponseMutualFundPurchaseInfoMinimumsSchema,
  'pricing?': GetMutualFundsWorld200ResponseMutualFundPurchaseInfoPricingSchema,
  'brokerages?': type('string[]').describe('List of brokerages where mutual fund can be purchased'),
}).describe('Purchase information for the mutual fund')

export type ResponseMutualFundWorldPurchaseInfo =
  typeof ResponseMutualFundWorldPurchaseInfoSchema.infer

export const ResponseMutualFundWorldRatingsSchema = type({
  'performance_rating?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Performance rating from 0 to 5'),
  'risk_rating?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Risk rating from 0 to 5'),
  'return_rating?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Return rating from 0 to 5'),
}).describe('Ratings of a mutual fund')

export type ResponseMutualFundWorldRatings = typeof ResponseMutualFundWorldRatingsSchema.infer

export const GetMutualFundsWorld200ResponseMutualFundRiskVolatilityMeasuresInnerSchema = type({
  'period?': type('string').describe('Period of a measure'),
  'alpha?': type('number').describe('Alpha score of a fund'),
  'alpha_category?': type('number').describe("Average alpha score of a fund's category"),
  'beta?': type('number').describe('Beta score of a fund'),
  'beta_category?': type('number').describe("Average beta score of a fund's category"),
  'mean_annual_return?': type('number').describe('Mean annual return of a fund'),
  'mean_annual_return_category?': type('number').describe(
    "Average mean annual return of a fund's category",
  ),
  'r_squared?': type('number').describe('R-squared metric of a fund'),
  'r_squared_category?': type('number').describe("Average r-squared metric of a fund's category"),
  'std?': type('number').describe('Standard deviation of a fund'),
  'std_category?': type('number').describe("Average standard deviation of a fund's category"),
  'sharpe_ratio?': type('number').describe('Sharpe ratio of a fund'),
  'sharpe_ratio_category?': type('number').describe("Average sharpe ratio of a fund's category"),
  'treynor_ratio?': type('number').describe('Treynor ratio of a fund'),
  'treynor_ratio_category?': type('number').describe("Average treynor ratio of a fund's category"),
})

export type GetMutualFundsWorld200ResponseMutualFundRiskVolatilityMeasuresInner =
  typeof GetMutualFundsWorld200ResponseMutualFundRiskVolatilityMeasuresInnerSchema.infer

export const GetMutualFundsWorld200ResponseMutualFundRiskValuationMetricsSchema = type({
  'price_to_earnings?': type('number').describe('Fund price to earnings metric'),
  'price_to_earnings_category?': type('number').describe(
    'Average price to earnings metric of funds in the same category',
  ),
  'price_to_book?': type('number').describe('Fund price to book metric'),
  'price_to_book_category?': type('number').describe(
    'Average price to book metric of funds in the same category',
  ),
  'price_to_sales?': type('number').describe('Fund price to sales metric'),
  'price_to_sales_category?': type('number').describe(
    'Average price to sales metric of funds in the same category',
  ),
  'price_to_cashflow?': type('number').describe('Fund price to cashflow metric'),
  'price_to_cashflow_category?': type('number').describe(
    'Average price to cashflow metric of funds in the same category',
  ),
  'median_market_capitalization?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Median market capitalization of a fund'),
  'median_market_capitalization_category?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Median market capitalization of funds in the same category'),
  '3_year_earnings_growth?': type('number').describe('Earnings growth over the last three years'),
  '3_year_earnings_growths_category?': type('number').describe(
    'Earnings growth over the last three years of funds in the same category',
  ),
}).describe('Valuation ratios and metrics of the fund and its category')

export type GetMutualFundsWorld200ResponseMutualFundRiskValuationMetrics =
  typeof GetMutualFundsWorld200ResponseMutualFundRiskValuationMetricsSchema.infer

export const ResponseMutualFundWorldRiskSchema = type({
  'volatility_measures?': type(
    GetMutualFundsWorld200ResponseMutualFundRiskVolatilityMeasuresInnerSchema,
  )
    .array()
    .describe('Volatility statistics of the fund'),
  'valuation_metrics?': GetMutualFundsWorld200ResponseMutualFundRiskValuationMetricsSchema,
}).describe('Risk and volatility statistics of the fund and its category over different periods')

export type ResponseMutualFundWorldRisk = typeof ResponseMutualFundWorldRiskSchema.infer

export const GetMutualFundsWorld200ResponseMutualFundSummaryPeopleInnerSchema = type({
  'name?': type('string').describe('Manager name'),
  'tenure_since?': type('string').describe('Manager tenuring date'),
})

export type GetMutualFundsWorld200ResponseMutualFundSummaryPeopleInner =
  typeof GetMutualFundsWorld200ResponseMutualFundSummaryPeopleInnerSchema.infer

export const ResponseMutualFundWorldSummarySchema = type({
  'symbol?': type('string').describe('All available fund types segmented by country'),
  'name?': type('string').describe('Fund name'),
  'fund_family?': type('string').describe('Investment company that manages the fund'),
  'fund_type?': type('string').describe('Type of the fund'),
  'currency?': type('string').describe('Currency of fund price'),
  'share_class_inception_date?': type('string').describe(
    'The date from which the fund started operations and the returns are calculated',
  ),
  'ytd_return?': type('number').describe(
    'Percentage of profit of the fund since the first trading day of the current calendar year',
  ),
  'expense_ratio_net?': type('number').describe(
    "Percentage of mutual fund assets steered toward a fund's operating expenses and fund management fees",
  ),
  'yield?': type('number').describe(
    "Income returned to its investors through interest and dividends generated by the fund's investments",
  ),
  'nav?': type('number').describe('Net Asset Value: fund value minus liabilities'),
  'min_investment?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Investment minimum'),
  'turnover_rate?': type('number').describe(
    'Percentage rate at which mutual fund replaces its holdings on investment every year',
  ),
  'net_assets?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total assets of a fund minus its total liabilities'),
  'overview?': type('string').describe('Description of the fund'),
  'people?': type(GetMutualFundsWorld200ResponseMutualFundSummaryPeopleInnerSchema)
    .array()
    .describe('Information about the fund’s managers'),
}).describe('A brief summary of a mutual fund')

export type ResponseMutualFundWorldSummary = typeof ResponseMutualFundWorldSummarySchema.infer

export const GetMutualFundsWorld200ResponseMutualFundSustainabilityCorporateEsgPillarsSchema = type(
  {
    'environmental?': type('number').describe('ESG environmental score'),
    'social?': type('number').describe('ESG social score'),
    'governance?': type('number').describe('ESG governance score'),
  },
).describe('Corporate ESG pillars')

export type GetMutualFundsWorld200ResponseMutualFundSustainabilityCorporateEsgPillars =
  typeof GetMutualFundsWorld200ResponseMutualFundSustainabilityCorporateEsgPillarsSchema.infer

export const ResponseMutualFundWorldSustainabilitySchema = type({
  'score?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Sustainability score: asset-weighted average of normalized company-level ESG Scores for the covered holdings in the portfolio from `0` to `100`',
    ),
  'corporate_esg_pillars?':
    GetMutualFundsWorld200ResponseMutualFundSustainabilityCorporateEsgPillarsSchema,
  'sustainable_investment?': type('boolean').describe(
    'Indication that the fund discloses in their prospectus that they employ socially responsible or ESG principles in their investment selection processes',
  ),
  'corporate_aum?': type('number').describe(
    'Percentage of AUM used to calculate sustainability score',
  ),
}).describe('Sustainability score and ESG (Environmental, Social, Governance) metrics for the fund')

export type ResponseMutualFundWorldSustainability =
  typeof ResponseMutualFundWorldSustainabilitySchema.infer

export const ResponseSanctionItemListSchema = type({
  name: type('string').describe('The sanction list name'),
  'published_at?': type('string').describe(
    'The sanction published date in the current sanctions list',
  ),
})

export type ResponseSanctionItemList = typeof ResponseSanctionItemListSchema.infer

export const ResponseSanctionItemSchema = type({
  source: type('string').describe('The sanction source'),
  program: type('string').describe('The sanction program'),
  notes: type('string').describe('Notes for the sanction'),
  lists: type(ResponseSanctionItemListSchema).array().describe('Sanction lists'),
})

export type ResponseSanctionItem = typeof ResponseSanctionItemSchema.infer

export const ResponseSanctionedEntitiySchema = type({
  symbol: type('string').describe('The instrument symbol ticker'),
  name: type('string').describe('The instrument name'),
  mic_code: type('string').describe('Market Identifier Code (MIC) under ISO 10383 standard'),
  country: type('string').describe('Country name'),
  sanction: ResponseSanctionItemSchema,
})

export type ResponseSanctionedEntitiy = typeof ResponseSanctionedEntitiySchema.infer

export const SplitsCalendarResponseItemSchema = type({
  date: type('string').describe('Stands for the split date'),
  'symbol?': type('string').describe('Ticker of the company'),
  'mic_code?': type('string').describe('Market Identifier Code (MIC) under ISO 10383 standard'),
  'exchange?': type('string').describe('Exchange name where the company is listed'),
  description: type('string').describe('Specification of the split event'),
  ratio: type('number').describe(
    "The ratio by which the number of a company's outstanding shares of stock are increased following a stock split. For example, a `4-for-1 split` results in four times as many outstanding shares, with each share selling at one forth of its pre-split price",
  ),
  from_factor: type('number').describe('From factor of the split'),
  to_factor: type('number').describe('To factor of the split'),
}).describe('List of stock splits')

export type SplitsCalendarResponseItem = typeof SplitsCalendarResponseItemSchema.infer

export const StockExchangeSchema = type({ 'country?': 'string', 'name?': 'string' }).describe(
  'Stock info',
)

export type StockExchange = typeof StockExchangeSchema.infer

export const StocksResponseItemSchema = type({
  symbol: type('string').describe('Instrument symbol (ticker)'),
  name: type('string').describe('Full name of instrument'),
  currency: type('string').describe(
    'Currency of the instrument according to the ISO 4217 standard',
  ),
  exchange: type('string').describe('Exchange where instrument is traded'),
  mic_code: type('string').describe('Market identifier code (MIC) under ISO 10383 standard'),
  country: type('string').describe('Country where exchange is located'),
  type: type('string').describe('Common issue type'),
  figi_code: type('string').describe('Financial instrument global identifier (FIGI)'),
  cfi_code: type('string').describe('Classification of Financial Instruments (CFI)'),
  isin: type('string').describe(
    'International securities identification number (ISIN). Available with the <a href="https://twelvedata.com/account/add-ons">ISIN Data add-on</a>.',
  ),
  cusip: type('string').describe(
    'A unique nine-character alphanumeric code used to identify financial securities, ensuring accurate data retrieval for the specified asset. Available with the <a href="https://twelvedata.com/account/add-ons">CUSIP Data add-on</a>.',
  ),
  'access?': EtfResponseItemAccessSchema,
}).describe('StocksResponseItem represents details of a stock instrument')

export type StocksResponseItem = typeof StocksResponseItemSchema.infer

export const SymbolSearchResponseItemAccessSchema = type({
  global: type('string').describe('Level of access to the symbol'),
  plan: type('string').describe('The individual plan name for the symbol'),
  plan_business: type('string').describe('The business plan name for the symbol'),
}).describe('Info on which plan symbol is available (displayed then `show_plan` is `true`)')

export type SymbolSearchResponseItemAccess = typeof SymbolSearchResponseItemAccessSchema.infer

export const SymbolSearchResponseItemSchema = type({
  symbol: type('string').describe('Ticker symbol of instrument'),
  instrument_name: type('string').describe('Name of exchange'),
  exchange: type('string').describe('Exchange where instrument is traded'),
  mic_code: type('string').describe('Market identifier code (MIC) under ISO 10383 standard'),
  exchange_timezone: type('string').describe('Time zone where exchange is located'),
  instrument_type: type('string').describe('Type of instrument'),
  country: type('string').describe('Country to which stock exchange belongs to'),
  currency: type('string').describe('Currency in which the instrument is traded'),
  'access?': SymbolSearchResponseItemAccessSchema,
}).describe('SymbolSearchResponseItem represents details of a symbol search result')

export type SymbolSearchResponseItem = typeof SymbolSearchResponseItemSchema.infer

export const TechnicalIndicatorsResponseMacdOutputValueSchema = type({
  'default_color?': type('string').describe(
    'Suggested color for displaying returns hex color code',
  ),
  'display?': type("'line' | 'histogram' | 'candle' | 'points'").describe(
    'How output value should be rendered',
  ),
  'min_range?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('If output value has minimum bound'),
  'max_range?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('If output value has maximum bound'),
}).describe(
  'Output parameter name. Example values: <code>ad</code>, <code>add</code>, <code>adxr</code>, <code>aroonosc</code>,  <code>macd</code>, <code>macd_signal</code>, <code>macd_hist</code>, etc',
)

export type TechnicalIndicatorsResponseMacdOutputValue =
  typeof TechnicalIndicatorsResponseMacdOutputValueSchema.infer

export const TechnicalIndicatorsResponseMacdOutputValuesSchema = type({
  'parameter_name?': TechnicalIndicatorsResponseMacdOutputValueSchema,
}).describe('An array of output values')

export type TechnicalIndicatorsResponseMacdOutputValues =
  typeof TechnicalIndicatorsResponseMacdOutputValuesSchema.infer

export const TechnicalIndicatorsResponseMacdParameterSchema = type({
  'default?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Specifies parameter value set by default'),
  'max_range?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('If the parameter has upper bound in order to ensure correct calculation'),
  'min_range?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('If the parameter has lower bound in order to ensure correct calculation'),
  'range?': type('string[]').describe('An array of available parameter values'),
  'type?': type('string').describe(
    'Type of parameter might be <code>string</code>, <code>int</code>, <code>float</code> or <code>array</code>',
  ),
}).describe(
  'Input parameter name. Example values: <code>series_type</code>, <code>fast_period</code>, <code>slow_period</code>, <code>time_period</code>, <code>signal_period</code>',
)

export type TechnicalIndicatorsResponseMacdParameter =
  typeof TechnicalIndicatorsResponseMacdParameterSchema.infer

export const TechnicalIndicatorsResponseMacdParametersSchema = type({
  'parameter_name?': TechnicalIndicatorsResponseMacdParameterSchema,
}).describe('An array of input parameters for the indicator')

export type TechnicalIndicatorsResponseMacdParameters =
  typeof TechnicalIndicatorsResponseMacdParametersSchema.infer

export const TechnicalIndicatorsResponseMacdTintingSchema = type({
  'display?': type('string').describe('How the tinting should be rendered'),
  'color?': type('string').describe('Hex color code for the tinting'),
  'transparency?': type('number').describe(
    'Transparency level, float value from <code>0</code> to <code>1</code>',
  ),
  'lower_bound?': type({}).describe(
    'Lower bound of tinting, can be a number or a return parameter name',
  ),
  'upper_bound?': type({}).describe(
    'Upper bound of tinting, can be a number or a return parameter name',
  ),
}).describe('An array of tinting values used for proper indicator coloring')

export type TechnicalIndicatorsResponseMacdTinting =
  typeof TechnicalIndicatorsResponseMacdTintingSchema.infer

export const TimeSeriesCrossItemSchema = type({
  datetime: type('string').describe(
    'Datetime at local exchange time referring to when the bar with specified interval was opened',
  ),
  open: type('string').describe('Price at the opening of the current bar'),
  high: type('string').describe('Highest price which occurred during the current bar'),
  low: type('string').describe('Lowest price which occurred during the current bar'),
  close: type('string').describe('Close price at the end of the bar'),
}).describe('TimeSeriesCrossItem represents a single data point in the time series')

export type TimeSeriesCrossItem = typeof TimeSeriesCrossItemSchema.infer

export const TimeSeriesItemSchema = type({
  datetime: type('string').describe(
    'Datetime at local exchange time referring to when the bar with specified interval was opened.',
  ),
  open: type('string').describe('Price at the opening of current bar'),
  high: type('string').describe('Highest price which occurred during the current bar.'),
  low: type('string').describe('Lowest price which occurred during the current bar.'),
  close: type('string').describe('Close price at the end of the bar.'),
  'volume?': type('string').describe('Trading volume which occurred during the current bar'),
})

export type TimeSeriesItem = typeof TimeSeriesItemSchema.infer

export const GetTimeSeriesAd200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
}).describe('Technical indicator information')

export type GetTimeSeriesAd200ResponseMetaIndicator =
  typeof GetTimeSeriesAd200ResponseMetaIndicatorSchema.infer

export const TimeSeriesIndicatorMetaSchema = type({
  'symbol?': type('string').describe(
    'The ticker symbol of an instrument for which data was requested.',
  ),
  'interval?': type('string').describe('The time gap between consecutive data points.'),
  'currency?': type('string').describe('The currency of a traded instrument.'),
  'exchange_timezone?': type('string').describe(
    'The timezone of the exchange where the instrument is traded.',
  ),
  'exchange?': type('string').describe('The exchange name where the instrument is traded.'),
  'mic_code?': type('string').describe(
    'The Market Identifier Code (MIC) of the exchange where the instrument is traded.',
  ),
  'type?': type('string').describe('The asset class to which the instrument belongs.'),
}).describe('Common metadata fields for time series indicator responses')

export type TimeSeriesIndicatorMeta = typeof TimeSeriesIndicatorMetaSchema.infer

export const GetTimeSeriesAd200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesAd200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesAd200ResponseMeta = typeof GetTimeSeriesAd200ResponseMetaSchema.infer

export const GetTimeSeriesAd200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  ad: type('string').describe('AD value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesAd200ResponseValuesInner =
  typeof GetTimeSeriesAd200ResponseValuesInnerSchema.infer

export const GetTimeSeriesAd200ResponseSchema = type({
  meta: GetTimeSeriesAd200ResponseMetaSchema,
  values: type(GetTimeSeriesAd200ResponseValuesInnerSchema).array(),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesAd200Response = typeof GetTimeSeriesAd200ResponseSchema.infer

export const GetTimeSeriesAdd200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type_1: type('string').describe(
    'Price type used as the first part of technical indicator',
  ),
  series_type_2: type('string').describe(
    'Price type used as the second part of technical indicator',
  ),
}).describe('Technical indicator information')

export type GetTimeSeriesAdd200ResponseMetaIndicator =
  typeof GetTimeSeriesAdd200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesAdd200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesAdd200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesAdd200ResponseMeta = typeof GetTimeSeriesAdd200ResponseMetaSchema.infer

export const GetTimeSeriesAdd200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  add: type('string').describe('Add value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesAdd200ResponseValuesInner =
  typeof GetTimeSeriesAdd200ResponseValuesInnerSchema.infer

export const GetTimeSeriesAdd200ResponseSchema = type({
  meta: GetTimeSeriesAdd200ResponseMetaSchema,
  values: type(GetTimeSeriesAdd200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesAdd200Response = typeof GetTimeSeriesAdd200ResponseSchema.infer

export const GetTimeSeriesAdOsc200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  fast_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of periods for fast moving average'),
  slow_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of periods for slow moving average'),
}).describe('Technical indicator information')

export type GetTimeSeriesAdOsc200ResponseMetaIndicator =
  typeof GetTimeSeriesAdOsc200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesAdOsc200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesAdOsc200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesAdOsc200ResponseMeta = typeof GetTimeSeriesAdOsc200ResponseMetaSchema.infer

export const GetTimeSeriesAdOsc200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  adosc: type('string').describe('Adosc value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesAdOsc200ResponseValuesInner =
  typeof GetTimeSeriesAdOsc200ResponseValuesInnerSchema.infer

export const GetTimeSeriesAdOsc200ResponseSchema = type({
  meta: GetTimeSeriesAdOsc200ResponseMetaSchema,
  values: type(GetTimeSeriesAdOsc200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesAdOsc200Response = typeof GetTimeSeriesAdOsc200ResponseSchema.infer

export const GetTimeSeriesAdx200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of periods to average over'),
}).describe('Technical indicator information')

export type GetTimeSeriesAdx200ResponseMetaIndicator =
  typeof GetTimeSeriesAdx200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesAdx200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesAdx200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesAdx200ResponseMeta = typeof GetTimeSeriesAdx200ResponseMetaSchema.infer

export const GetTimeSeriesAdx200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  adx: type('string').describe('ADX value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesAdx200ResponseValuesInner =
  typeof GetTimeSeriesAdx200ResponseValuesInnerSchema.infer

export const GetTimeSeriesAdx200ResponseSchema = type({
  meta: GetTimeSeriesAdx200ResponseMetaSchema,
  values: type(GetTimeSeriesAdx200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesAdx200Response = typeof GetTimeSeriesAdx200ResponseSchema.infer

export const GetTimeSeriesAdxr200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of periods to average over'),
}).describe('Technical indicator information')

export type GetTimeSeriesAdxr200ResponseMetaIndicator =
  typeof GetTimeSeriesAdxr200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesAdxr200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesAdxr200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesAdxr200ResponseMeta = typeof GetTimeSeriesAdxr200ResponseMetaSchema.infer

export const GetTimeSeriesAdxr200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  adxr: type('string').describe('Adxr value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesAdxr200ResponseValuesInner =
  typeof GetTimeSeriesAdxr200ResponseValuesInnerSchema.infer

export const GetTimeSeriesAdxr200ResponseSchema = type({
  meta: GetTimeSeriesAdxr200ResponseMetaSchema,
  values: type(GetTimeSeriesAdxr200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesAdxr200Response = typeof GetTimeSeriesAdxr200ResponseSchema.infer

export const GetAnalystRatingsLight200ResponseMetaSchema = type({
  symbol: type('string').describe('Symbol ticker of the instrument'),
  name: type('string').describe('Name of the instrument'),
  currency: type('string').describe('Currency in which the instrument is traded'),
  exchange_timezone: type('string').describe('Timezone of the exchange'),
  exchange: type('string').describe('Exchange where the instrument is traded'),
  mic_code: type('string').describe('Market identifier code (MIC) under ISO 10383 standard'),
  type: type('string').describe('Type of the instrument'),
}).describe('Meta information about the instrument')

export type GetAnalystRatingsLight200ResponseMeta =
  typeof GetAnalystRatingsLight200ResponseMetaSchema.infer

export const GetAnalystRatingsLight200ResponseRatingsInnerSchema = type({
  date: type('string').describe('Date when the rating was released'),
  firm: type('string').describe('Firm that issued the ranking'),
  'rating_change?': type('string').describe(
    'Defines the action of the firm to ranking, could be `Maintains`, `Upgrade`, `Downgrade`, `Initiates` or `Reiterates`',
  ),
  'rating_current?': type('string').describe("Current firm's ranking of the instrument"),
  'rating_prior?': type('string').describe("Prior firm's ranking of the instrument"),
})

export type GetAnalystRatingsLight200ResponseRatingsInner =
  typeof GetAnalystRatingsLight200ResponseRatingsInnerSchema.infer

export const GetAnalystRatingsLight200ResponseSchema = type({
  meta: GetAnalystRatingsLight200ResponseMetaSchema,
  'ratings?': type(GetAnalystRatingsLight200ResponseRatingsInnerSchema)
    .array()
    .describe('List of analyst ratings'),
  status: type('string').describe('Response status'),
})

export type GetAnalystRatingsLight200Response = typeof GetAnalystRatingsLight200ResponseSchema.infer

export const GetAnalystRatingsUsEquities200ResponseRatingsInnerSchema = type({
  date: type('string').describe('Date when the rating was released'),
  firm: type('string').describe('Firm that issued the ranking'),
  'analyst_name?': type('string').describe('Name of an analyst'),
  'rating_change?': type('string').describe(
    'Defines the action of the firm to ranking, could be `Maintains`, `Upgrade`, `Downgrade`, `Initiates`, `Reiterates`, `Assumes`, or `Reinstates`',
  ),
  'rating_current?': type('string').describe("Current firm's ranking of the instrument"),
  'rating_prior?': type('string').describe("Prior firm's ranking of the instrument"),
  'time?': type('string').describe('Time when the rating was released or updated'),
  'action_price_target?': type('string').describe('Action that firm took towards target price'),
  'price_target_current?': type('number').describe(
    "Current firm's price target for the instrument",
  ),
  'price_target_prior?': type('number').describe("Prior firm's price target for the instrument"),
})

export type GetAnalystRatingsUsEquities200ResponseRatingsInner =
  typeof GetAnalystRatingsUsEquities200ResponseRatingsInnerSchema.infer

export const GetAnalystRatingsUsEquities200ResponseSchema = type({
  meta: GetAnalystRatingsLight200ResponseMetaSchema,
  'ratings?': type(GetAnalystRatingsUsEquities200ResponseRatingsInnerSchema)
    .array()
    .describe('List of analyst ratings'),
  status: type('string').describe('Response status'),
})

export type GetAnalystRatingsUsEquities200Response =
  typeof GetAnalystRatingsUsEquities200ResponseSchema.infer

export const GetApiUsage200ResponseSchema = type({
  timestamp: type('string').describe('Current timestamp in UTC timezone'),
  current_usage: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of requests made in last minute'),
  plan_limit: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Your personal API limit (requests/minute) depending on the plan'),
  'daily_usage?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'API credits used today, counted from midnight UTC. Returned only on the Basic plan; paid plans have no daily limit.',
    ),
  'plan_daily_limit?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Daily cap of API credits. Returned only on the Basic plan, where it is 800; paid plans have no daily limit.',
    ),
  'plan_category?': type('string').describe('Plan category name'),
})

export type GetApiUsage200Response = typeof GetApiUsage200ResponseSchema.infer

export const GetTimeSeriesApo200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
  fast_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of periods for fast moving average'),
  slow_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of periods for slow moving average'),
  ma_type: type('string').describe('Type of moving average used'),
}).describe('Technical indicator information')

export type GetTimeSeriesApo200ResponseMetaIndicator =
  typeof GetTimeSeriesApo200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesApo200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesApo200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesApo200ResponseMeta = typeof GetTimeSeriesApo200ResponseMetaSchema.infer

export const GetTimeSeriesApo200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  apo: type('string').describe('APO value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesApo200ResponseValuesInner =
  typeof GetTimeSeriesApo200ResponseValuesInnerSchema.infer

export const GetTimeSeriesApo200ResponseSchema = type({
  meta: GetTimeSeriesApo200ResponseMetaSchema,
  values: type(GetTimeSeriesApo200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesApo200Response = typeof GetTimeSeriesApo200ResponseSchema.infer

export const GetTimeSeriesAroon200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of periods to average over'),
}).describe('Technical indicator information')

export type GetTimeSeriesAroon200ResponseMetaIndicator =
  typeof GetTimeSeriesAroon200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesAroon200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesAroon200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesAroon200ResponseMeta = typeof GetTimeSeriesAroon200ResponseMetaSchema.infer

export const GetTimeSeriesAroon200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  aroon_down: type('string').describe('Aroon down value'),
  aroon_up: type('string').describe('Aroon up value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesAroon200ResponseValuesInner =
  typeof GetTimeSeriesAroon200ResponseValuesInnerSchema.infer

export const GetTimeSeriesAroon200ResponseSchema = type({
  meta: GetTimeSeriesAroon200ResponseMetaSchema,
  values: type(GetTimeSeriesAroon200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesAroon200Response = typeof GetTimeSeriesAroon200ResponseSchema.infer

export const GetTimeSeriesAroonOsc200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of periods to average over'),
}).describe('Technical indicator information')

export type GetTimeSeriesAroonOsc200ResponseMetaIndicator =
  typeof GetTimeSeriesAroonOsc200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesAroonOsc200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesAroonOsc200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesAroonOsc200ResponseMeta =
  typeof GetTimeSeriesAroonOsc200ResponseMetaSchema.infer

export const GetTimeSeriesAroonOsc200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  aroonosc: type('string').describe('Aroon oscillator value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesAroonOsc200ResponseValuesInner =
  typeof GetTimeSeriesAroonOsc200ResponseValuesInnerSchema.infer

export const GetTimeSeriesAroonOsc200ResponseSchema = type({
  meta: GetTimeSeriesAroonOsc200ResponseMetaSchema,
  values: type(GetTimeSeriesAroonOsc200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesAroonOsc200Response = typeof GetTimeSeriesAroonOsc200ResponseSchema.infer

export const GetTimeSeriesAtr200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of periods to average over'),
}).describe('Technical indicator information')

export type GetTimeSeriesAtr200ResponseMetaIndicator =
  typeof GetTimeSeriesAtr200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesAtr200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesAtr200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesAtr200ResponseMeta = typeof GetTimeSeriesAtr200ResponseMetaSchema.infer

export const GetTimeSeriesAtr200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  atr: type('string').describe('ATR value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesAtr200ResponseValuesInner =
  typeof GetTimeSeriesAtr200ResponseValuesInnerSchema.infer

export const GetTimeSeriesAtr200ResponseSchema = type({
  meta: GetTimeSeriesAtr200ResponseMetaSchema,
  values: type(GetTimeSeriesAtr200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesAtr200Response = typeof GetTimeSeriesAtr200ResponseSchema.infer

export const GetTimeSeriesAvg200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of periods to average over'),
}).describe('Technical indicator information')

export type GetTimeSeriesAvg200ResponseMetaIndicator =
  typeof GetTimeSeriesAvg200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesAvg200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesAvg200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesAvg200ResponseMeta = typeof GetTimeSeriesAvg200ResponseMetaSchema.infer

export const GetTimeSeriesAvg200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  avg: type('string').describe('Avg value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesAvg200ResponseValuesInner =
  typeof GetTimeSeriesAvg200ResponseValuesInnerSchema.infer

export const GetTimeSeriesAvg200ResponseSchema = type({
  meta: GetTimeSeriesAvg200ResponseMetaSchema,
  values: type(GetTimeSeriesAvg200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesAvg200Response = typeof GetTimeSeriesAvg200ResponseSchema.infer

export const GetTimeSeriesAvgPrice200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
}).describe('Technical indicator information')

export type GetTimeSeriesAvgPrice200ResponseMetaIndicator =
  typeof GetTimeSeriesAvgPrice200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesAvgPrice200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesAvgPrice200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesAvgPrice200ResponseMeta =
  typeof GetTimeSeriesAvgPrice200ResponseMetaSchema.infer

export const GetTimeSeriesAvgPrice200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  avgprice: type('string').describe('Avgprice value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesAvgPrice200ResponseValuesInner =
  typeof GetTimeSeriesAvgPrice200ResponseValuesInnerSchema.infer

export const GetTimeSeriesAvgPrice200ResponseSchema = type({
  meta: GetTimeSeriesAvgPrice200ResponseMetaSchema,
  values: type(GetTimeSeriesAvgPrice200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesAvgPrice200Response = typeof GetTimeSeriesAvgPrice200ResponseSchema.infer

export const GetBalanceSheet200ResponseMetaSchema = type({
  symbol: type('string').describe('Ticker symbol of instrument'),
  name: type('string').describe('Name of the company'),
  currency: type('string').describe(
    'Currency of the balance sheet according to the ISO 4217 standard',
  ),
  exchange: type('string').describe('Exchange where instrument is traded'),
  mic_code: type('string').describe('Market identifier code (MIC) under ISO 10383 standard'),
  exchange_timezone: type('string').describe('Exchange timezone'),
  period: type('string').describe('Values can be annual or quarterly'),
}).describe('Metadata about the balance sheet')

export type GetBalanceSheet200ResponseMeta = typeof GetBalanceSheet200ResponseMetaSchema.infer

export const GetBalanceSheet200ResponseBalanceSheetInnerAssetsCurrentAssetsSchema = type({
  'cash?': type('number').describe('Cash includes currency, bank accounts, and undeposited checks'),
  'cash_equivalents?': type('number').describe(
    'Represents cash equivalents that have high credit quality and are highly liquid',
  ),
  'cash_and_cash_equivalents?': type('number').describe(
    "Combined value of cash and cash equivalents when company doesn't report a breakdown",
  ),
  'other_short_term_investments?': type('number').describe(
    'Represents other short term investments',
  ),
  'accounts_receivable?': type('number').describe(
    'Represents the balance of money due to a firm for goods or services delivered or used but not yet paid for by customers',
  ),
  'other_receivables?': type('number').describe('Represents other receivables'),
  'inventory?': type('number').describe(
    'Represents the goods available for sale and raw materials used to produce goods available for sale',
  ),
  'prepaid_assets?': type('number').describe(
    'Represents expense that has already been paid for, but which has not yet been consumed',
  ),
  'restricted_cash?': type('number').describe(
    'Represents money that is held for a specific purpose and thus not available to the company for immediate or general business use',
  ),
  'assets_held_for_sale?': type('number').describe('Represents assets which company plans to sell'),
  'hedging_assets?': type('number').describe('Represents money that is spent on hedging assets'),
  'other_current_assets?': type('number').describe('Represents other current assets'),
  'total_current_assets?': type('number').describe('All current assets values in a total'),
}).describe('Current assets section')

export type GetBalanceSheet200ResponseBalanceSheetInnerAssetsCurrentAssets =
  typeof GetBalanceSheet200ResponseBalanceSheetInnerAssetsCurrentAssetsSchema.infer

export const GetBalanceSheet200ResponseBalanceSheetInnerAssetsNonCurrentAssetsSchema = type({
  'properties?': type('number').describe('Represents property owned'),
  'land_and_improvements?': type('number').describe('Represents land and improvements owned'),
  'machinery_furniture_equipment?': type('number').describe(
    'Represents office equipment, furniture, and vehicles owned',
  ),
  'construction_in_progress?': type('number').describe(
    'Represents the cost of construction work, which is not yet completed',
  ),
  'leases?': type('number').describe('Represents operating and financial leases'),
  'accumulated_depreciation?': type('number').describe(
    'Represents the cumulative depreciation of an asset that has been recorded',
  ),
  'goodwill?': type('number').describe(
    'Represents the value of a brand name, solid customer base, good customer relations, good employee relations, and proprietary technology',
  ),
  'investment_properties?': type('number').describe(
    'Represents real estate property purchased with the intention of earning a return on the investment',
  ),
  'financial_assets?': type('number').describe(
    'Represents liquid asset that gets its value from a contractual right or ownership claim',
  ),
  'intangible_assets?': type('number').describe(
    'Represents the patents, trademarks, and other intellectual properties',
  ),
  'investments_and_advances?': type('number').describe(
    'Represents available for sale financial securities',
  ),
  'other_non_current_assets?': type('number').describe('Represents other long-term assets'),
  'total_non_current_assets?': type('number').describe('All long-term assets values in total'),
}).describe('Non-current assets section')

export type GetBalanceSheet200ResponseBalanceSheetInnerAssetsNonCurrentAssets =
  typeof GetBalanceSheet200ResponseBalanceSheetInnerAssetsNonCurrentAssetsSchema.infer

export const GetBalanceSheet200ResponseBalanceSheetInnerAssetsSchema = type({
  'current_assets?': GetBalanceSheet200ResponseBalanceSheetInnerAssetsCurrentAssetsSchema,
  'non_current_assets?': GetBalanceSheet200ResponseBalanceSheetInnerAssetsNonCurrentAssetsSchema,
  'total_assets?': type('number').describe(
    'The sum of total_current_assets + total_non_current_assets',
  ),
}).describe('Assets section of the balance sheet')

export type GetBalanceSheet200ResponseBalanceSheetInnerAssets =
  typeof GetBalanceSheet200ResponseBalanceSheetInnerAssetsSchema.infer

export const GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesCurrentLiabilitiesSchema = type({
  'accounts_payable?': type('number').describe(
    'Refers to an account within the general ledger that represents an obligation to pay off a short-term debt to creditors or suppliers',
  ),
  'accrued_expenses?': type('number').describe(
    'Represents payments that a company is obligated to pay in the future for which goods and services have already been delivered',
  ),
  'short_term_debt?': type('number').describe(
    'Represents current debt and capital lease obligations',
  ),
  'deferred_revenue?': type('number').describe(
    'Represents advance payments a company receives for products or services that are to be delivered or performed in the future',
  ),
  'tax_payable?': type('number').describe('Represents taxes due to the government within one year'),
  'pensions?': type('number').describe('Represents to pensions to be paid out'),
  'other_current_liabilities?': type('number').describe('Represents other current liabilities'),
  'total_current_liabilities?': type('number').describe('Represents total current liabilities'),
}).describe('Current liabilities section')

export type GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesCurrentLiabilities =
  typeof GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesCurrentLiabilitiesSchema.infer

export const GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesNonCurrentLiabilitiesSchema =
  type({
    'long_term_provisions?': type('number').describe(
      'Represents money set aside for employee benefits such as gratuity',
    ),
    'long_term_debt?': type('number').describe(
      'Represents amount of outstanding debt that has a maturity of 12 months or longer',
    ),
    'provision_for_risks_and_charges?': type('number').describe(
      'Represents funds set aside as assets to pay for anticipated future losses',
    ),
    'deferred_liabilities?': type('number').describe(
      'Represents revenue producing activity for which revenue has not yet been recognized, and is not expected to be recognized in the next 12 months',
    ),
    'derivative_product_liabilities?': type('number').describe(
      'Represents the value of derivative financial instruments that a company has issued',
    ),
    'other_non_current_liabilities?': type('number').describe(
      'Represents other non-current liabilities',
    ),
    'total_non_current_liabilities?': type('number').describe(
      'Represents total non-current liabilities',
    ),
  }).describe('Non-current liabilities section')

export type GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesNonCurrentLiabilities =
  typeof GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesNonCurrentLiabilitiesSchema.infer

export const GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesSchema = type({
  'current_liabilities?':
    GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesCurrentLiabilitiesSchema,
  'non_current_liabilities?':
    GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesNonCurrentLiabilitiesSchema,
  'total_liabilities?': type('number').describe(
    'The sum of total_current_liabilities + total_non_current_liabilities',
  ),
}).describe('Liabilities section of the balance sheet')

export type GetBalanceSheet200ResponseBalanceSheetInnerLiabilities =
  typeof GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesSchema.infer

export const GetBalanceSheet200ResponseBalanceSheetInnerShareholdersEquitySchema = type({
  'common_stock?': type('number').describe(
    'Represents net worth of investors shares, which is equal to the total_assets - total_liabilities',
  ),
  'retained_earnings?': type('number').describe(
    'Refers to the profits earned minus dividends paid',
  ),
  'other_shareholders_equity?': type('number').describe(
    'Represents other not affecting retained earnings gains and looses',
  ),
  'total_shareholders_equity?': type('number').describe(
    "Represents the net worth of a company, which is the amount that would be returned to shareholders if a company's total assets were liquidated, and all of its debts were repaid",
  ),
  'additional_paid_in_capital?': type('number').describe(
    'Represents the additional paid-in capital, which is the amount shareholders have invested in a company above the par value of its stock',
  ),
  'treasury_stock?': type('number').describe(
    'Represents the value of shares that have been repurchased by the company and are held in its treasury',
  ),
  'minority_interest?': type('number').describe(
    "Represents the portion of shareholders' equity that is attributable to minority shareholders in a subsidiary company",
  ),
}).describe("Shareholders' equity section of the balance sheet")

export type GetBalanceSheet200ResponseBalanceSheetInnerShareholdersEquity =
  typeof GetBalanceSheet200ResponseBalanceSheetInnerShareholdersEquitySchema.infer

export const GetBalanceSheet200ResponseBalanceSheetInnerSchema = type({
  fiscal_date: type('string').describe('Date of fiscal period ending'),
  'year?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Fiscal year'),
  'assets?': GetBalanceSheet200ResponseBalanceSheetInnerAssetsSchema,
  'liabilities?': GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesSchema,
  'shareholders_equity?': GetBalanceSheet200ResponseBalanceSheetInnerShareholdersEquitySchema,
})

export type GetBalanceSheet200ResponseBalanceSheetInner =
  typeof GetBalanceSheet200ResponseBalanceSheetInnerSchema.infer

export const GetBalanceSheet200ResponseSchema = type({
  meta: GetBalanceSheet200ResponseMetaSchema,
  balance_sheet: type(GetBalanceSheet200ResponseBalanceSheetInnerSchema)
    .array()
    .describe('Array of balance sheet records'),
})

export type GetBalanceSheet200Response = typeof GetBalanceSheet200ResponseSchema.infer

export const GetBalanceSheetConsolidated200ResponseSchema = type({
  balance_sheet: type(BalanceSheetConsolidatedItemSchema).array().describe('Balance sheet data'),
  'status?': type('string').describe('Response status'),
})

export type GetBalanceSheetConsolidated200Response =
  typeof GetBalanceSheetConsolidated200ResponseSchema.infer

export const AdvancedRequestValueSchema = type({ 'url?': type('string').describe('Requested url') })

export type AdvancedRequestValue = typeof AdvancedRequestValueSchema.infer

export const Advanced200ResponseSchema = type({
  'code?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('HTTP status code'),
  'status?': type('string').describe('Status of the request'),
  'data?': type({ '[string]': type({}) }).describe(
    'Response data containing individual request results',
  ),
})

export type Advanced200Response = typeof Advanced200ResponseSchema.infer

export const GetTimeSeriesBBands200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of periods to average over'),
  sd: type('number').describe('Number of standard deviations'),
  ma_type: type('string').describe('Moving average type'),
}).describe('Technical indicator information')

export type GetTimeSeriesBBands200ResponseMetaIndicator =
  typeof GetTimeSeriesBBands200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesBBands200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesBBands200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesBBands200ResponseMeta =
  typeof GetTimeSeriesBBands200ResponseMetaSchema.infer

export const GetTimeSeriesBBands200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  upper_band: type('string').describe('Upper band value'),
  middle_band: type('string').describe('Middle band value'),
  lower_band: type('string').describe('Lower band value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesBBands200ResponseValuesInner =
  typeof GetTimeSeriesBBands200ResponseValuesInnerSchema.infer

export const GetTimeSeriesBBands200ResponseSchema = type({
  meta: GetTimeSeriesBBands200ResponseMetaSchema,
  values: type(GetTimeSeriesBBands200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesBBands200Response = typeof GetTimeSeriesBBands200ResponseSchema.infer

export const GetTimeSeriesBeta200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type_1: type('string').describe(
    'Price type used as the first part of technical indicator',
  ),
  series_type_2: type('string').describe(
    'Price type used as the second part of technical indicator',
  ),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of periods to average over'),
}).describe('Technical indicator information')

export type GetTimeSeriesBeta200ResponseMetaIndicator =
  typeof GetTimeSeriesBeta200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesBeta200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesBeta200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesBeta200ResponseMeta = typeof GetTimeSeriesBeta200ResponseMetaSchema.infer

export const GetTimeSeriesBeta200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  beta: type('string').describe('Beta value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesBeta200ResponseValuesInner =
  typeof GetTimeSeriesBeta200ResponseValuesInnerSchema.infer

export const GetTimeSeriesBeta200ResponseSchema = type({
  meta: GetTimeSeriesBeta200ResponseMetaSchema,
  values: type(GetTimeSeriesBeta200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesBeta200Response = typeof GetTimeSeriesBeta200ResponseSchema.infer

export const GetBonds200ResponseResultSchema = type({
  count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total number of matching instruments'),
  list: type(BondResponseItemSchema).array().describe('List of bonds'),
})

export type GetBonds200ResponseResult = typeof GetBonds200ResponseResultSchema.infer

export const GetBonds200ResponseSchema = type({
  result: GetBonds200ResponseResultSchema,
  status: type('string').describe('Response status'),
})

export type GetBonds200Response = typeof GetBonds200ResponseSchema.infer

export const GetTimeSeriesBop200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
}).describe('Technical indicator information')

export type GetTimeSeriesBop200ResponseMetaIndicator =
  typeof GetTimeSeriesBop200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesBop200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesBop200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesBop200ResponseMeta = typeof GetTimeSeriesBop200ResponseMetaSchema.infer

export const GetTimeSeriesBop200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  bop: type('string').describe('Bop value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesBop200ResponseValuesInner =
  typeof GetTimeSeriesBop200ResponseValuesInnerSchema.infer

export const GetTimeSeriesBop200ResponseSchema = type({
  meta: GetTimeSeriesBop200ResponseMetaSchema,
  values: type(GetTimeSeriesBop200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesBop200Response = typeof GetTimeSeriesBop200ResponseSchema.infer

export const GetCashFlow200ResponseMetaSchema = type({
  symbol: type('string').describe('Symbol ticker of instrument'),
  name: type('string').describe('Name of the company'),
  currency: type('string').describe(
    'Currency of the cash flow data according to the ISO 4217 standard',
  ),
  exchange: type('string').describe('Exchange where instrument is traded'),
  mic_code: type('string').describe('Market identifier code (MIC) under ISO 10383 standard'),
  exchange_timezone: type('string').describe('Exchange timezone'),
  period: type('string').describe('Period of the cash flow data (Annual or Quarterly)'),
}).describe('Meta information about the response')

export type GetCashFlow200ResponseMeta = typeof GetCashFlow200ResponseMetaSchema.infer

export const GetCashFlow200ResponseSchema = type({
  meta: GetCashFlow200ResponseMetaSchema,
  cash_flow: type(CashFlowStructSchema).array().describe('Cash flow data'),
})

export type GetCashFlow200Response = typeof GetCashFlow200ResponseSchema.infer

export const GetCashFlowConsolidated200ResponseSchema = type({
  cash_flow: type(CashFlowDataSchema).array().describe('Cash flow data'),
  'status?': type('string').describe('Response status'),
})

export type GetCashFlowConsolidated200Response =
  typeof GetCashFlowConsolidated200ResponseSchema.infer

export const GetTimeSeriesCci200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of periods to average over'),
}).describe('Technical indicator information')

export type GetTimeSeriesCci200ResponseMetaIndicator =
  typeof GetTimeSeriesCci200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesCci200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesCci200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesCci200ResponseMeta = typeof GetTimeSeriesCci200ResponseMetaSchema.infer

export const GetTimeSeriesCci200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  cci: type('string').describe('CCI value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesCci200ResponseValuesInner =
  typeof GetTimeSeriesCci200ResponseValuesInnerSchema.infer

export const GetTimeSeriesCci200ResponseSchema = type({
  meta: GetTimeSeriesCci200ResponseMetaSchema,
  values: type(GetTimeSeriesCci200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesCci200Response = typeof GetTimeSeriesCci200ResponseSchema.infer

export const GetTimeSeriesCeil200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
}).describe('Technical indicator information')

export type GetTimeSeriesCeil200ResponseMetaIndicator =
  typeof GetTimeSeriesCeil200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesCeil200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesCeil200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesCeil200ResponseMeta = typeof GetTimeSeriesCeil200ResponseMetaSchema.infer

export const GetTimeSeriesCeil200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  ceil: type('string').describe('Ceil value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesCeil200ResponseValuesInner =
  typeof GetTimeSeriesCeil200ResponseValuesInnerSchema.infer

export const GetTimeSeriesCeil200ResponseSchema = type({
  meta: GetTimeSeriesCeil200ResponseMetaSchema,
  values: type(GetTimeSeriesCeil200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesCeil200Response = typeof GetTimeSeriesCeil200ResponseSchema.infer

export const GetTimeSeriesCmo200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of periods to average over'),
}).describe('Technical indicator information')

export type GetTimeSeriesCmo200ResponseMetaIndicator =
  typeof GetTimeSeriesCmo200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesCmo200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesCmo200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesCmo200ResponseMeta = typeof GetTimeSeriesCmo200ResponseMetaSchema.infer

export const GetTimeSeriesCmo200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  cmo: type('string').describe('CMO value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesCmo200ResponseValuesInner =
  typeof GetTimeSeriesCmo200ResponseValuesInnerSchema.infer

export const GetTimeSeriesCmo200ResponseSchema = type({
  meta: GetTimeSeriesCmo200ResponseMetaSchema,
  values: type(GetTimeSeriesCmo200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesCmo200Response = typeof GetTimeSeriesCmo200ResponseSchema.infer

export const GetCommodities200ResponseSchema = type({
  count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Count'),
  data: type(CommoditiesResponseItemSchema).array().describe('List of commodities'),
  status: type('string').describe('Response status'),
})

export type GetCommodities200Response = typeof GetCommodities200ResponseSchema.infer

export const GetTimeSeriesCoppock200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
  wma_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of periods for weighted moving average'),
  long_roc_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of periods for long term rate of change'),
  short_roc_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of periods for short term rate of change'),
}).describe('Technical indicator information')

export type GetTimeSeriesCoppock200ResponseMetaIndicator =
  typeof GetTimeSeriesCoppock200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesCoppock200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesCoppock200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesCoppock200ResponseMeta =
  typeof GetTimeSeriesCoppock200ResponseMetaSchema.infer

export const GetTimeSeriesCoppock200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  coppock: type('string').describe('Coppock value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesCoppock200ResponseValuesInner =
  typeof GetTimeSeriesCoppock200ResponseValuesInnerSchema.infer

export const GetTimeSeriesCoppock200ResponseSchema = type({
  meta: GetTimeSeriesCoppock200ResponseMetaSchema,
  values: type(GetTimeSeriesCoppock200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesCoppock200Response = typeof GetTimeSeriesCoppock200ResponseSchema.infer

export const GetTimeSeriesCorrel200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type_1: type('string').describe(
    'Price type used as the first part of technical indicator',
  ),
  series_type_2: type('string').describe(
    'Price type used as the second part of technical indicator',
  ),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of periods to average over'),
}).describe('Technical indicator information')

export type GetTimeSeriesCorrel200ResponseMetaIndicator =
  typeof GetTimeSeriesCorrel200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesCorrel200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesCorrel200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesCorrel200ResponseMeta =
  typeof GetTimeSeriesCorrel200ResponseMetaSchema.infer

export const GetTimeSeriesCorrel200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  correl: type('string').describe('Correl value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesCorrel200ResponseValuesInner =
  typeof GetTimeSeriesCorrel200ResponseValuesInnerSchema.infer

export const GetTimeSeriesCorrel200ResponseSchema = type({
  meta: GetTimeSeriesCorrel200ResponseMetaSchema,
  values: type(GetTimeSeriesCorrel200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesCorrel200Response = typeof GetTimeSeriesCorrel200ResponseSchema.infer

export const GetCountries200ResponseSchema = type({
  data: type(CountryResponseItemSchema)
    .array()
    .describe('List of countries with their ISO codes, names, capital, and currency'),
})

export type GetCountries200Response = typeof GetCountries200ResponseSchema.infer

export const GetCrossListings200ResponseSchema = type({ 'result?': CrossListingsResultSchema })

export type GetCrossListings200Response = typeof GetCrossListings200ResponseSchema.infer

export const GetTimeSeriesCrsi200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
  rsi_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of periods for RSI used to calculate price momentum'),
  up_down_length: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of periods for RSI used to calculate up/down trend'),
  percent_rank_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of periods used to calculate PercentRank'),
}).describe('Technical indicator information')

export type GetTimeSeriesCrsi200ResponseMetaIndicator =
  typeof GetTimeSeriesCrsi200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesCrsi200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesCrsi200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesCrsi200ResponseMeta = typeof GetTimeSeriesCrsi200ResponseMetaSchema.infer

export const GetTimeSeriesCrsi200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  crsi: type('string').describe('crsi value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesCrsi200ResponseValuesInner =
  typeof GetTimeSeriesCrsi200ResponseValuesInnerSchema.infer

export const GetTimeSeriesCrsi200ResponseSchema = type({
  meta: GetTimeSeriesCrsi200ResponseMetaSchema,
  values: type(GetTimeSeriesCrsi200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesCrsi200Response = typeof GetTimeSeriesCrsi200ResponseSchema.infer

export const GetCryptocurrencies200ResponseSchema = type({
  count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Count'),
  data: type(CryptocurrencyResponseItemSchema).array().describe('List of cryptocurrencies'),
  status: type('string').describe('Response status'),
})

export type GetCryptocurrencies200Response = typeof GetCryptocurrencies200ResponseSchema.infer

export const GetCryptocurrencyExchanges200ResponseSchema = type({
  data: type(CryptocurrencyExchangesResponseItemSchema)
    .array()
    .describe('List of cryptocurrency exchanges'),
  status: type('string').describe('Response status'),
})

export type GetCryptocurrencyExchanges200Response =
  typeof GetCryptocurrencyExchanges200ResponseSchema.infer

export const GetCurrencyConversion200ResponseSchema = type({
  symbol: type('string').describe('Requested currency symbol'),
  rate: type('number').describe('Real-time exchange rate for the corresponding symbol'),
  'amount?': type('number').describe('Amount of converted currency'),
  timestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of the rate'),
})

export type GetCurrencyConversion200Response = typeof GetCurrencyConversion200ResponseSchema.infer

export const GetTimeSeriesDema200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of periods to average over'),
}).describe('Technical indicator information')

export type GetTimeSeriesDema200ResponseMetaIndicator =
  typeof GetTimeSeriesDema200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesDema200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesDema200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesDema200ResponseMeta = typeof GetTimeSeriesDema200ResponseMetaSchema.infer

export const GetTimeSeriesDema200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  dema: type('string').describe('Dema value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesDema200ResponseValuesInner =
  typeof GetTimeSeriesDema200ResponseValuesInnerSchema.infer

export const GetTimeSeriesDema200ResponseSchema = type({
  meta: GetTimeSeriesDema200ResponseMetaSchema,
  values: type(GetTimeSeriesDema200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesDema200Response = typeof GetTimeSeriesDema200ResponseSchema.infer

export const GetDirectHolders200ResponseMetaSchema = type({
  symbol: type('string').describe('Ticker symbol of instrument'),
  name: type('string').describe('Name of symbol'),
  currency: type('string').describe(
    'Currency of the instrument according to the ISO 4217 standard',
  ),
  exchange: type('string').describe('Exchange where instrument is traded'),
  mic_code: type('string').describe('Market identifier code (MIC) under ISO 10383 standard'),
  exchange_timezone: type('string').describe('Timezone of the exchange'),
}).describe('Meta information about the financial instrument')

export type GetDirectHolders200ResponseMeta = typeof GetDirectHolders200ResponseMetaSchema.infer

export const GetDirectHolders200ResponseSchema = type({
  meta: GetDirectHolders200ResponseMetaSchema,
  direct_holders: type(DirectHolderItemSchema)
    .array()
    .describe('List of direct holders for the financial instrument'),
})

export type GetDirectHolders200Response = typeof GetDirectHolders200ResponseSchema.infer

export const GetTimeSeriesDiv200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type_1: type('string').describe(
    'Price type used as the first part of technical indicator',
  ),
  series_type_2: type('string').describe(
    'Price type used as the second part of technical indicator',
  ),
}).describe('Technical indicator information')

export type GetTimeSeriesDiv200ResponseMetaIndicator =
  typeof GetTimeSeriesDiv200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesDiv200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesDiv200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesDiv200ResponseMeta = typeof GetTimeSeriesDiv200ResponseMetaSchema.infer

export const GetTimeSeriesDiv200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  div: type('string').describe('Div value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesDiv200ResponseValuesInner =
  typeof GetTimeSeriesDiv200ResponseValuesInnerSchema.infer

export const GetTimeSeriesDiv200ResponseSchema = type({
  meta: GetTimeSeriesDiv200ResponseMetaSchema,
  values: type(GetTimeSeriesDiv200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesDiv200Response = typeof GetTimeSeriesDiv200ResponseSchema.infer

export const GetDividends200ResponseMetaSchema = type({
  'symbol?': type('string').describe('Ticker symbol of instrument'),
  'name?': type('string').describe('Name of symbol'),
  'currency?': type('string').describe('Currency in which instrument is traded'),
  'exchange?': type('string').describe('Exchange where instrument is traded'),
  'mic_code?': type('string').describe('Market identifier code (MIC) under ISO 10383 standard'),
  'exchange_timezone?': type('string').describe('Timezone of the exchange'),
}).describe('Json object with request general information')

export type GetDividends200ResponseMeta = typeof GetDividends200ResponseMetaSchema.infer

export const GetDividends200ResponseDividendsInnerSchema = type({
  ex_date: type('string').describe('Stands for the ex date'),
  amount: type('number').describe('Stands for the payment amount'),
})

export type GetDividends200ResponseDividendsInner =
  typeof GetDividends200ResponseDividendsInnerSchema.infer

export const GetDividends200ResponseSchema = type({
  meta: GetDividends200ResponseMetaSchema,
  dividends: type(GetDividends200ResponseDividendsInnerSchema)
    .array()
    .describe('List of dividends'),
})

export type GetDividends200Response = typeof GetDividends200ResponseSchema.infer

export const GetTimeSeriesDpo200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of periods to average over'),
  centered: type('boolean').describe(
    'Specifies if there should be a shift to match the current price',
  ),
}).describe('Technical indicator information')

export type GetTimeSeriesDpo200ResponseMetaIndicator =
  typeof GetTimeSeriesDpo200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesDpo200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesDpo200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesDpo200ResponseMeta = typeof GetTimeSeriesDpo200ResponseMetaSchema.infer

export const GetTimeSeriesDpo200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  dpo: type('string').describe('DPO value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesDpo200ResponseValuesInner =
  typeof GetTimeSeriesDpo200ResponseValuesInnerSchema.infer

export const GetTimeSeriesDpo200ResponseSchema = type({
  meta: GetTimeSeriesDpo200ResponseMetaSchema,
  values: type(GetTimeSeriesDpo200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesDpo200Response = typeof GetTimeSeriesDpo200ResponseSchema.infer

export const GetTimeSeriesDx200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of periods to average over'),
}).describe('Technical indicator information')

export type GetTimeSeriesDx200ResponseMetaIndicator =
  typeof GetTimeSeriesDx200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesDx200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesDx200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesDx200ResponseMeta = typeof GetTimeSeriesDx200ResponseMetaSchema.infer

export const GetTimeSeriesDx200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  dx: type('string').describe('dx value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesDx200ResponseValuesInner =
  typeof GetTimeSeriesDx200ResponseValuesInnerSchema.infer

export const GetTimeSeriesDx200ResponseSchema = type({
  meta: GetTimeSeriesDx200ResponseMetaSchema,
  values: type(GetTimeSeriesDx200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesDx200Response = typeof GetTimeSeriesDx200ResponseSchema.infer

export const GetEarliestTimestamp200ResponseSchema = type({
  datetime: type('string').describe('Earliest datetime, the format depends on interval'),
  unix_time: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Datetime converted to UNIX timestamp'),
})

export type GetEarliestTimestamp200Response = typeof GetEarliestTimestamp200ResponseSchema.infer

export const GetEarnings200ResponseMetaSchema = type({
  symbol: type('string').describe('Symbol of the instrument'),
  name: type('string').describe('Name of the company'),
  currency: type('string').describe('Currency in which the instrument is traded'),
  exchange: type('string').describe('Exchange where the instrument is traded'),
  mic_code: type('string').describe('Market identifier code (MIC) under ISO 10383 standard'),
  exchange_timezone: type('string').describe('Timezone of the exchange'),
}).describe('Metadata about the instrument')

export type GetEarnings200ResponseMeta = typeof GetEarnings200ResponseMetaSchema.infer

export const GetEarnings200ResponseSchema = type({
  meta: GetEarnings200ResponseMetaSchema,
  earnings: type(EarningsItemSchema).array().describe('List of earnings data'),
  status: type('string').describe('Response status'),
})

export type GetEarnings200Response = typeof GetEarnings200ResponseSchema.infer

export const GetEarningsCalendar200ResponseEarningsValueInnerSchema = type({
  'symbol?': type('string').describe('Instrument symbol (ticker)'),
  'name?': type('string').describe('Full name of instrument'),
  'currency?': type('string').describe(
    'Currency in which instrument is traded by ISO 4217 standard',
  ),
  'exchange?': type('string').describe('Exchange where instrument is traded'),
  'mic_code?': type('string').describe('Market identifier code (MIC) under ISO 10383 standard'),
  'country?': type('string').describe('Country where exchange is located'),
  'time?': type('string').describe(
    'Can be either of the following values: `Pre Market`, `After Hours`, `Time Not Supplied`',
  ),
  'eps_estimate?': type('number').describe('Analyst estimate of the future company earning'),
  'eps_actual?': type('number').describe('Actual value of reported earning'),
  'difference?': type('number').describe('Delta between `eps_actual` and `eps_estimate`'),
  'surprise_prc?': type('number').describe(
    'Surprise in percentage of the `eps_actual` related to `eps_estimate`',
  ),
})

export type GetEarningsCalendar200ResponseEarningsValueInner =
  typeof GetEarningsCalendar200ResponseEarningsValueInnerSchema.infer

export const GetEarningsCalendar200ResponseSchema = type({
  earnings: type({
    '[string]': type(GetEarningsCalendar200ResponseEarningsValueInnerSchema).array(),
  }).describe('Map of dates to earnings data'),
  status: type('string').describe('Response status'),
})

export type GetEarningsCalendar200Response = typeof GetEarningsCalendar200ResponseSchema.infer

export const GetEarningsEstimate200ResponseMetaSchema = type({
  symbol: type('string').describe('Symbol ticker of the instrument'),
  name: type('string').describe('Name of the instrument'),
  currency: type('string').describe('Currency in which the instrument is traded'),
  exchange_timezone: type('string').describe('Timezone of the exchange'),
  exchange: type('string').describe('Exchange where the instrument is traded'),
  mic_code: type('string').describe('Market identifier code (MIC) under ISO 10383 standard'),
  type: type('string').describe('Type of the instrument'),
}).describe('Meta information about the symbol')

export type GetEarningsEstimate200ResponseMeta =
  typeof GetEarningsEstimate200ResponseMetaSchema.infer

export const GetEarningsEstimate200ResponseEarningsEstimateInnerSchema = type({
  date: type('string').describe('Date of the earnings estimate'),
  period: type('string').describe(
    'Period of estimation, can be `current_quarter`, `next_quarter`, `current_year`, or `next_year`',
  ),
  'number_of_analysts?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of analysts that made the estimation'),
  'avg_estimate?': type('number').describe('Average estimation across analysts'),
  'low_estimate?': type('number').describe('Lowest estimation given by an analyst'),
  'high_estimate?': type('number').describe('Highest estimation given by an analyst'),
  'year_ago_eps?': type('number').describe(
    "Average estimation of this period's earnings given a year ago",
  ),
})

export type GetEarningsEstimate200ResponseEarningsEstimateInner =
  typeof GetEarningsEstimate200ResponseEarningsEstimateInnerSchema.infer

export const GetEarningsEstimate200ResponseSchema = type({
  meta: GetEarningsEstimate200ResponseMetaSchema,
  earnings_estimate: type(GetEarningsEstimate200ResponseEarningsEstimateInnerSchema)
    .array()
    .describe('List of earnings estimates'),
  status: type('string').describe('Response status'),
})

export type GetEarningsEstimate200Response = typeof GetEarningsEstimate200ResponseSchema.infer

export const GetEdgarFilingsArchive200ResponseMetaSchema = type({
  symbol: type('string').describe('Ticker of the company'),
  exchange: type('string').describe('Exchange name where the company is listed'),
  mic_code: type('string').describe('Market Identifier Code (MIC) under ISO 10383 standard'),
  type: type('string').describe('Issue type of the stock'),
}).describe('Meta information about the company and listing')

export type GetEdgarFilingsArchive200ResponseMeta =
  typeof GetEdgarFilingsArchive200ResponseMetaSchema.infer

export const GetEdgarFilingsArchive200ResponseSchema = type({
  meta: GetEdgarFilingsArchive200ResponseMetaSchema,
  values: type(EdgarFilingValueSchema).array().describe('List of filings'),
})

export type GetEdgarFilingsArchive200Response = typeof GetEdgarFilingsArchive200ResponseSchema.infer

export const GetTimeSeriesEma200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of periods to average over'),
}).describe('Technical indicator information')

export type GetTimeSeriesEma200ResponseMetaIndicator =
  typeof GetTimeSeriesEma200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesEma200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesEma200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesEma200ResponseMeta = typeof GetTimeSeriesEma200ResponseMetaSchema.infer

export const GetTimeSeriesEma200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  ema: type('string').describe('EMA value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesEma200ResponseValuesInner =
  typeof GetTimeSeriesEma200ResponseValuesInnerSchema.infer

export const GetTimeSeriesEma200ResponseSchema = type({
  meta: GetTimeSeriesEma200ResponseMetaSchema,
  values: type(GetTimeSeriesEma200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesEma200Response = typeof GetTimeSeriesEma200ResponseSchema.infer

export const GetEod200ResponseSchema = type({
  symbol: type('string').describe('Symbol passed'),
  exchange: type('string').describe('Exchange where instrument is traded'),
  'mic_code?': type('string').describe('Market identifier code (MIC) under ISO 10383 standard'),
  'currency?': type('string').describe('Currency in which instrument is denominated'),
  datetime: type('string').describe(
    'Datetime in defined timezone referring to when the bar with specified interval was opened',
  ),
  close: type('string').describe('The most recent end of day close price'),
})

export type GetEod200Response = typeof GetEod200ResponseSchema.infer

export const GetEpsRevisions200ResponseEpsRevisionInnerSchema = type({
  date: type('string').describe('Date of the EPS estimate'),
  period: type('string').describe(
    'Period of estimation, can be `current_quarter`, `next_quarter`, `current_year`, or `next_year`',
  ),
  'up_last_week?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of up revisions over the last 7 days'),
  'up_last_month?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of up revisions over the last 30 days'),
  'down_last_week?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of down revisions over the last 7 days'),
  'down_last_month?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of down revisions over the last 30 days'),
})

export type GetEpsRevisions200ResponseEpsRevisionInner =
  typeof GetEpsRevisions200ResponseEpsRevisionInnerSchema.infer

export const GetEpsRevisions200ResponseSchema = type({
  meta: GetEarningsEstimate200ResponseMetaSchema,
  eps_revision: type(GetEpsRevisions200ResponseEpsRevisionInnerSchema)
    .array()
    .describe('EPS revision data'),
  status: type('string').describe('Status of the response'),
})

export type GetEpsRevisions200Response = typeof GetEpsRevisions200ResponseSchema.infer

export const GetEpsTrend200ResponseEpsTrendInnerSchema = type({
  date: type('string').describe('Date of the estimation'),
  period: type('string').describe(
    'Period of estimation, can be `current_quarter`, `next_quarter`, `current_year`, or `next_year`',
  ),
  'current_estimate?': type('number').describe('Actual EPS estimation for the period'),
  '7_days_ago?': type('number').describe('EPS estimation value 7 days ago'),
  '30_days_ago?': type('number').describe('EPS estimation value 30 days ago'),
  '60_days_ago?': type('number').describe('EPS estimation value 60 days ago'),
  '90_days_ago?': type('number').describe('EPS estimation value 90 days ago'),
})

export type GetEpsTrend200ResponseEpsTrendInner =
  typeof GetEpsTrend200ResponseEpsTrendInnerSchema.infer

export const GetEpsTrend200ResponseSchema = type({
  meta: GetEarningsEstimate200ResponseMetaSchema,
  eps_trend: type(GetEpsTrend200ResponseEpsTrendInnerSchema).array().describe('EPS trend data'),
  status: type('string').describe('Status of the response'),
})

export type GetEpsTrend200Response = typeof GetEpsTrend200ResponseSchema.infer

export const GetEtf200ResponseSchema = type({
  count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Count'),
  data: type(EtfResponseItemSchema).array().describe('List of ETFs'),
  status: type('string').describe('Response status'),
})

export type GetEtf200Response = typeof GetEtf200ResponseSchema.infer

export const GetETFsFamily200ResponseSchema = type({
  result: type({ '[string]': 'string[]' }).describe('List of fund families by country'),
  status: type('string').describe('Status of the response'),
})

export type GetETFsFamily200Response = typeof GetETFsFamily200ResponseSchema.infer

export const GetETFsList200ResponseResultSchema = type({
  count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total number of matching funds'),
  list: type(ETFsListResponseItemSchema).array().describe('List of ETFs'),
})

export type GetETFsList200ResponseResult = typeof GetETFsList200ResponseResultSchema.infer

export const GetETFsList200ResponseSchema = type({
  result: GetETFsList200ResponseResultSchema,
  status: type('string').describe('Status of the response'),
})

export type GetETFsList200Response = typeof GetETFsList200ResponseSchema.infer

export const GetETFsType200ResponseSchema = type({
  result: type({ '[string]': 'string[]' }).describe('List of fund types by country'),
  status: type('string').describe('Status of the response'),
})

export type GetETFsType200Response = typeof GetETFsType200ResponseSchema.infer

export const GetETFsWorld200ResponseEtfSummarySchema = type({
  symbol: type('string').describe('All available fund types segmented by country'),
  name: type('string').describe('Fund name'),
  'fund_family?': type('string').describe('Investment company that manages the fund'),
  'fund_type?': type('string').describe('Type of the fund'),
  'currency?': type('string').describe('Currency of fund price'),
  'share_class_inception_date?': type('string').describe(
    'The date from which the fund started operations and the returns are calculated',
  ),
  'ytd_return?': type('number').describe(
    'Percentage of profit of the fund since the first trading day of the current calendar year',
  ),
  'expense_ratio_net?': type('number').describe(
    "Percentage of ETF assets steered toward a fund's operating expenses and fund management fees",
  ),
  'yield?': type('number').describe(
    "Income returned to its investors through interest and dividends generated by the fund's investments",
  ),
  'nav?': type('number').describe('Net Asset Value: fund value minus liabilities'),
  'last_price?': type('number').describe('Last price of the fund'),
  'turnover_rate?': type('number').describe(
    'Percentage rate at which ETF replaces its holdings on investment every year',
  ),
  'net_assets?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total assets of a fund minus its total liabilities'),
  'overview?': type('string').describe('Description of the fund'),
}).describe('A brief summary of a etf')

export type GetETFsWorld200ResponseEtfSummary = typeof GetETFsWorld200ResponseEtfSummarySchema.infer

export const GetETFsWorld200ResponseEtfPerformanceTrailingReturnsInnerSchema = type({
  'period?': type('string').describe('Period of trailing returns'),
  'share_class_return?': type('number').describe('Fund returns (%) generated over a given period'),
  'category_return?': type('number').describe(
    'Same category average returns (%) generated over a given period',
  ),
})

export type GetETFsWorld200ResponseEtfPerformanceTrailingReturnsInner =
  typeof GetETFsWorld200ResponseEtfPerformanceTrailingReturnsInnerSchema.infer

export const GetETFsWorld200ResponseEtfPerformanceAnnualTotalReturnsInnerSchema = type({
  'year?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Year of total returns'),
  'share_class_return?': type('number').describe(
    'Fund total returns (%) generated over a given year',
  ),
  'category_return?': type('number').describe(
    'Same category average total returns (%) generated over a given year',
  ),
})

export type GetETFsWorld200ResponseEtfPerformanceAnnualTotalReturnsInner =
  typeof GetETFsWorld200ResponseEtfPerformanceAnnualTotalReturnsInnerSchema.infer

export const GetETFsWorld200ResponseEtfPerformanceSchema = type({
  'trailing_returns?': type(GetETFsWorld200ResponseEtfPerformanceTrailingReturnsInnerSchema)
    .array()
    .describe(
      'Performance returns of the fund and its category over various trailing time periods',
    ),
  'annual_total_returns?': type(GetETFsWorld200ResponseEtfPerformanceAnnualTotalReturnsInnerSchema)
    .array()
    .describe('Fund and category total returns (%) for each calendar year'),
}).describe('Detailed performance of a etf')

export type GetETFsWorld200ResponseEtfPerformance =
  typeof GetETFsWorld200ResponseEtfPerformanceSchema.infer

export const GetETFsWorld200ResponseEtfRiskVolatilityMeasuresInnerSchema = type({
  'period?': type('string').describe('Period of a measure'),
  'alpha?': type('number').describe('Alpha score of a fund'),
  'alpha_category?': type('number').describe("Average alpha score of a fund's category"),
  'beta?': type('number').describe('Beta score of a fund'),
  'beta_category?': type('number').describe("Average beta score of a fund's category"),
  'mean_annual_return?': type('number').describe('Mean annual return of a fund'),
  'mean_annual_return_category?': type('number').describe(
    "Average mean annual return of a fund's category",
  ),
  'r_squared?': type('number').describe('R-squared metric of a fund'),
  'r_squared_category?': type('number').describe("Average r-squared metric of a fund's category"),
  'std?': type('number').describe('Standard deviation of a fund'),
  'std_category?': type('number').describe("Average standard deviation of a fund's category"),
  'sharpe_ratio?': type('number').describe('Sharpe ratio of a fund'),
  'sharpe_ratio_category?': type('number').describe("Average sharpe ratio of a fund's category"),
  'treynor_ratio?': type('number').describe('Treynor ratio of a fund'),
  'treynor_ratio_category?': type('number').describe("Average treynor ratio of a fund's category"),
})

export type GetETFsWorld200ResponseEtfRiskVolatilityMeasuresInner =
  typeof GetETFsWorld200ResponseEtfRiskVolatilityMeasuresInnerSchema.infer

export const GetETFsWorld200ResponseEtfRiskValuationMetricsSchema = type({
  'price_to_earnings?': type('number').describe('Fund price to earnings metric'),
  'price_to_book?': type('number').describe('Fund price to book metric'),
  'price_to_sales?': type('number').describe('Fund price to sales metric'),
  'price_to_cashflow?': type('number').describe('Fund price to cashflow metric'),
}).describe('Valuation ratios and metrics of the fund and its category')

export type GetETFsWorld200ResponseEtfRiskValuationMetrics =
  typeof GetETFsWorld200ResponseEtfRiskValuationMetricsSchema.infer

export const GetETFsWorld200ResponseEtfRiskSchema = type({
  'volatility_measures?': type(GetETFsWorld200ResponseEtfRiskVolatilityMeasuresInnerSchema)
    .array()
    .describe('Risk and volatility statistics of the fund and its category over different periods'),
  'valuation_metrics?': GetETFsWorld200ResponseEtfRiskValuationMetricsSchema,
}).describe('Risk metrics of a etf')

export type GetETFsWorld200ResponseEtfRisk = typeof GetETFsWorld200ResponseEtfRiskSchema.infer

export const GetETFsWorld200ResponseEtfCompositionMajorMarketSectorsInnerSchema = type({
  'sector?': type('string').describe('Sector category of a fund exposure'),
  'weight?': type('number').describe('Weight of a fund exposure in a sector'),
})

export type GetETFsWorld200ResponseEtfCompositionMajorMarketSectorsInner =
  typeof GetETFsWorld200ResponseEtfCompositionMajorMarketSectorsInnerSchema.infer

export const GetETFsWorld200ResponseEtfCompositionCountryAllocationInnerSchema = type({
  'country?': type('string').describe('Country name'),
  'allocation?': type('number').describe(
    "Percentages of a fund's net assets distributed to securities of the country",
  ),
})

export type GetETFsWorld200ResponseEtfCompositionCountryAllocationInner =
  typeof GetETFsWorld200ResponseEtfCompositionCountryAllocationInnerSchema.infer

export const GetETFsWorld200ResponseEtfCompositionAssetAllocationSchema = type({
  'cash?': type('number').describe('Percentage of overall portfolio composition in cash'),
  'stocks?': type('number').describe('Percentage of overall portfolio composition in stocks'),
  'preferred_stocks?': type('number').describe(
    'Percentage of overall portfolio composition in preferred stocks',
  ),
  'convertables?': type('number').describe(
    'Percentage of overall portfolio composition in convertable securities',
  ),
  'bonds?': type('number').describe('Percentage of overall portfolio composition in bond'),
  'others?': type('number').describe(
    'Percentage of overall portfolio composition in other forms of holding',
  ),
}).describe('Asset allocation of a fund by different asset classes and their respective weights')

export type GetETFsWorld200ResponseEtfCompositionAssetAllocation =
  typeof GetETFsWorld200ResponseEtfCompositionAssetAllocationSchema.infer

export const GetETFsWorld200ResponseEtfCompositionTopHoldingsInnerSchema = type({
  'symbol?': type('string').describe('Symbol ticker of a holding instrument'),
  'name?': type('string').describe('Name of a holding instrument'),
  'exchange?': type('string').describe('Exchange where instrument is traded'),
  'mic_code?': type('string').describe('Market Identifier Code (MIC) under ISO 10383 standard'),
  'weight?': type('number').describe(
    'Weight of a holding instrument in overall portfolio composition',
  ),
})

export type GetETFsWorld200ResponseEtfCompositionTopHoldingsInner =
  typeof GetETFsWorld200ResponseEtfCompositionTopHoldingsInnerSchema.infer

export const GetETFsWorld200ResponseEtfCompositionBondBreakdownAverageMaturitySchema = type({
  'fund?': type('number').describe('Average maturity of bond holding of a fund'),
  'category?': type('number').describe(
    'Average maturity of bond holding of funds in the same category',
  ),
}).describe('Average credit rating of bond holding of a fund')

export type GetETFsWorld200ResponseEtfCompositionBondBreakdownAverageMaturity =
  typeof GetETFsWorld200ResponseEtfCompositionBondBreakdownAverageMaturitySchema.infer

export const GetETFsWorld200ResponseEtfCompositionBondBreakdownAverageDurationSchema = type({
  'fund?': type('number').describe('Average duration of bond holding of a fund'),
  'category?': type('number').describe(
    'Average duration of bond holding of funds in the same category',
  ),
}).describe('Average duration of bond holding of a fund')

export type GetETFsWorld200ResponseEtfCompositionBondBreakdownAverageDuration =
  typeof GetETFsWorld200ResponseEtfCompositionBondBreakdownAverageDurationSchema.infer

export const GetETFsWorld200ResponseEtfCompositionBondBreakdownCreditQualityInnerSchema = type({
  'grade?': type('string').describe('Rating of bond holding of a fund from AAA to below B'),
  'weight?': type('number').describe('Weight of bond holding in fund portfolio'),
})

export type GetETFsWorld200ResponseEtfCompositionBondBreakdownCreditQualityInner =
  typeof GetETFsWorld200ResponseEtfCompositionBondBreakdownCreditQualityInnerSchema.infer

export const GetETFsWorld200ResponseEtfCompositionBondBreakdownSchema = type({
  'average_maturity?': GetETFsWorld200ResponseEtfCompositionBondBreakdownAverageMaturitySchema,
  'average_duration?': GetETFsWorld200ResponseEtfCompositionBondBreakdownAverageDurationSchema,
  'credit_quality?': type(
    GetETFsWorld200ResponseEtfCompositionBondBreakdownCreditQualityInnerSchema,
  )
    .array()
    .describe(
      'Breakdown of the fund’s bond holdings by credit rating and their respective portfolio weights',
    ),
}).describe('Breakdown of the fund’s portfolio by bond holding characteristics')

export type GetETFsWorld200ResponseEtfCompositionBondBreakdown =
  typeof GetETFsWorld200ResponseEtfCompositionBondBreakdownSchema.infer

export const GetETFsWorld200ResponseEtfCompositionSchema = type({
  'major_market_sectors?': type(GetETFsWorld200ResponseEtfCompositionMajorMarketSectorsInnerSchema)
    .array()
    .describe(
      'Breakdown of the fund’s portfolio by major industry sectors and their respective weights',
    ),
  'country_allocation?': type(GetETFsWorld200ResponseEtfCompositionCountryAllocationInnerSchema)
    .array()
    .describe('Breakdown of the fund’s portfolio by country and their respective weights'),
  'asset_allocation?': GetETFsWorld200ResponseEtfCompositionAssetAllocationSchema,
  'top_holdings?': type(GetETFsWorld200ResponseEtfCompositionTopHoldingsInnerSchema)
    .array()
    .describe(
      'Top holdings of a fund with their respective weights in the overall portfolio composition',
    ),
  'bond_breakdown?': GetETFsWorld200ResponseEtfCompositionBondBreakdownSchema,
}).describe('Composition of a etf')

export type GetETFsWorld200ResponseEtfComposition =
  typeof GetETFsWorld200ResponseEtfCompositionSchema.infer

export const GetETFsWorld200ResponseEtfSchema = type({
  'summary?': GetETFsWorld200ResponseEtfSummarySchema,
  'performance?': GetETFsWorld200ResponseEtfPerformanceSchema,
  'risk?': GetETFsWorld200ResponseEtfRiskSchema,
  'composition?': GetETFsWorld200ResponseEtfCompositionSchema,
}).describe('Etf information')

export type GetETFsWorld200ResponseEtf = typeof GetETFsWorld200ResponseEtfSchema.infer

export const GetETFsWorld200ResponseSchema = type({
  etf: GetETFsWorld200ResponseEtfSchema,
  status: type('string').describe('Status of the response'),
})

export type GetETFsWorld200Response = typeof GetETFsWorld200ResponseSchema.infer

export const GetETFsWorldComposition200ResponseEtfCompositionSchema = type({
  'major_market_sectors?': type(GetETFsWorld200ResponseEtfCompositionMajorMarketSectorsInnerSchema)
    .array()
    .describe(
      'Breakdown of the fund’s portfolio by major industry sectors and their respective weights',
    ),
  'country_allocation?': type(GetETFsWorld200ResponseEtfCompositionCountryAllocationInnerSchema)
    .array()
    .describe('Breakdown of the fund’s portfolio by country and their respective weights'),
  'asset_allocation?': GetETFsWorld200ResponseEtfCompositionAssetAllocationSchema,
  'top_holdings?': type(GetETFsWorld200ResponseEtfCompositionTopHoldingsInnerSchema)
    .array()
    .describe(
      'Top holdings of a fund with their respective weights in the overall portfolio composition',
    ),
  'bond_breakdown?': GetETFsWorld200ResponseEtfCompositionBondBreakdownSchema,
}).describe('Composition of a etf')

export type GetETFsWorldComposition200ResponseEtfComposition =
  typeof GetETFsWorldComposition200ResponseEtfCompositionSchema.infer

export const GetETFsWorldComposition200ResponseEtfSchema = type({
  'composition?': GetETFsWorldComposition200ResponseEtfCompositionSchema,
}).describe('Etf information')

export type GetETFsWorldComposition200ResponseEtf =
  typeof GetETFsWorldComposition200ResponseEtfSchema.infer

export const GetETFsWorldComposition200ResponseSchema = type({
  etf: GetETFsWorldComposition200ResponseEtfSchema,
  status: type('string').describe('Status of the response'),
})

export type GetETFsWorldComposition200Response =
  typeof GetETFsWorldComposition200ResponseSchema.infer

export const GetETFsWorldPerformance200ResponseEtfPerformanceSchema = type({
  'trailing_returns?': type(GetETFsWorld200ResponseEtfPerformanceTrailingReturnsInnerSchema)
    .array()
    .describe(
      'Performance returns of the fund and its category over various trailing time periods',
    ),
  'annual_total_returns?': type(GetETFsWorld200ResponseEtfPerformanceAnnualTotalReturnsInnerSchema)
    .array()
    .describe('Fund and category total returns (%) for each calendar year'),
}).describe('Detailed performance of a etf')

export type GetETFsWorldPerformance200ResponseEtfPerformance =
  typeof GetETFsWorldPerformance200ResponseEtfPerformanceSchema.infer

export const GetETFsWorldPerformance200ResponseEtfSchema = type({
  'performance?': GetETFsWorldPerformance200ResponseEtfPerformanceSchema,
}).describe('Etf information')

export type GetETFsWorldPerformance200ResponseEtf =
  typeof GetETFsWorldPerformance200ResponseEtfSchema.infer

export const GetETFsWorldPerformance200ResponseSchema = type({
  etf: GetETFsWorldPerformance200ResponseEtfSchema,
  status: type('string').describe('Status of the response'),
})

export type GetETFsWorldPerformance200Response =
  typeof GetETFsWorldPerformance200ResponseSchema.infer

export const GetETFsWorldRisk200ResponseEtfRiskSchema = type({
  'volatility_measures?': type(GetETFsWorld200ResponseEtfRiskVolatilityMeasuresInnerSchema)
    .array()
    .describe('Risk and volatility statistics of the fund and its category over different periods'),
  'valuation_metrics?': GetETFsWorld200ResponseEtfRiskValuationMetricsSchema,
}).describe('Risk metrics of a etf')

export type GetETFsWorldRisk200ResponseEtfRisk =
  typeof GetETFsWorldRisk200ResponseEtfRiskSchema.infer

export const GetETFsWorldRisk200ResponseEtfSchema = type({
  'risk?': GetETFsWorldRisk200ResponseEtfRiskSchema,
}).describe('Etf information')

export type GetETFsWorldRisk200ResponseEtf = typeof GetETFsWorldRisk200ResponseEtfSchema.infer

export const GetETFsWorldRisk200ResponseSchema = type({
  etf: GetETFsWorldRisk200ResponseEtfSchema,
  status: type('string').describe('Status of the response'),
})

export type GetETFsWorldRisk200Response = typeof GetETFsWorldRisk200ResponseSchema.infer

export const GetETFsWorldSummary200ResponseEtfSummarySchema = type({
  symbol: type('string').describe('All available fund types segmented by country'),
  name: type('string').describe('Fund name'),
  'fund_family?': type('string').describe('Investment company that manages the fund'),
  'fund_type?': type('string').describe('Type of the fund'),
  'currency?': type('string').describe('Currency of fund price'),
  'share_class_inception_date?': type('string').describe(
    'The date from which the fund started operations and the returns are calculated',
  ),
  'ytd_return?': type('number').describe(
    'Percentage of profit of the fund since the first trading day of the current calendar year',
  ),
  'expense_ratio_net?': type('number').describe(
    "Percentage of ETF assets steered toward a fund's operating expenses and fund management fees",
  ),
  'yield?': type('number').describe(
    "Income returned to its investors through interest and dividends generated by the fund's investments",
  ),
  'nav?': type('number').describe('Net Asset Value: fund value minus liabilities'),
  'last_price?': type('number').describe('Last price of the fund'),
  'turnover_rate?': type('number').describe(
    'Percentage rate at which ETF replaces its holdings on investment every year',
  ),
  'net_assets?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total assets of a fund minus its total liabilities'),
  'overview?': type('string').describe('Description of the fund'),
}).describe('A brief summary of a ETF')

export type GetETFsWorldSummary200ResponseEtfSummary =
  typeof GetETFsWorldSummary200ResponseEtfSummarySchema.infer

export const GetETFsWorldSummary200ResponseEtfSchema = type({
  'summary?': GetETFsWorldSummary200ResponseEtfSummarySchema,
}).describe('Etf information')

export type GetETFsWorldSummary200ResponseEtf = typeof GetETFsWorldSummary200ResponseEtfSchema.infer

export const GetETFsWorldSummary200ResponseSchema = type({
  etf: GetETFsWorldSummary200ResponseEtfSchema,
  status: type('string').describe('Status of the response'),
})

export type GetETFsWorldSummary200Response = typeof GetETFsWorldSummary200ResponseSchema.infer

export const GetExchangeRate200ResponseSchema = type({
  symbol: type('string').describe('Requested currency symbol'),
  rate: type('number').describe('Real-time exchange rate for the corresponding symbol'),
  timestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of the rate'),
})

export type GetExchangeRate200Response = typeof GetExchangeRate200ResponseSchema.infer

export const GetExchangeSchedule200ResponseSchema = type({
  data: type(ExchangeScheduleResponseItemSchema).array(),
})

export type GetExchangeSchedule200Response = typeof GetExchangeSchedule200ResponseSchema.infer

export const GetExchanges200ResponseSchema = type({
  data: type(ExchangesResponseItemSchema).array().describe('List of exchanges'),
  status: type('string').describe('Response status'),
})

export type GetExchanges200Response = typeof GetExchanges200ResponseSchema.infer

export const GetTimeSeriesExp200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
}).describe('Technical indicator information')

export type GetTimeSeriesExp200ResponseMetaIndicator =
  typeof GetTimeSeriesExp200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesExp200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesExp200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesExp200ResponseMeta = typeof GetTimeSeriesExp200ResponseMetaSchema.infer

export const GetTimeSeriesExp200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  exp: type('string').describe('Exp value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesExp200ResponseValuesInner =
  typeof GetTimeSeriesExp200ResponseValuesInnerSchema.infer

export const GetTimeSeriesExp200ResponseSchema = type({
  meta: GetTimeSeriesExp200ResponseMetaSchema,
  values: type(GetTimeSeriesExp200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesExp200Response = typeof GetTimeSeriesExp200ResponseSchema.infer

export const GetTimeSeriesFloor200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
}).describe('Technical indicator information')

export type GetTimeSeriesFloor200ResponseMetaIndicator =
  typeof GetTimeSeriesFloor200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesFloor200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesFloor200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesFloor200ResponseMeta = typeof GetTimeSeriesFloor200ResponseMetaSchema.infer

export const GetTimeSeriesFloor200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  floor: type('string').describe('Floor value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesFloor200ResponseValuesInner =
  typeof GetTimeSeriesFloor200ResponseValuesInnerSchema.infer

export const GetTimeSeriesFloor200ResponseSchema = type({
  meta: GetTimeSeriesFloor200ResponseMetaSchema,
  values: type(GetTimeSeriesFloor200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesFloor200Response = typeof GetTimeSeriesFloor200ResponseSchema.infer

export const GetForexPairs200ResponseSchema = type({
  count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Count'),
  data: type(ForexResponseItemSchema).array().describe('List of forex pairs'),
  status: type('string').describe('Response status'),
})

export type GetForexPairs200Response = typeof GetForexPairs200ResponseSchema.infer

export const GetFundHolders200ResponseMetaSchema = type({
  symbol: type('string').describe('Ticker symbol of instrument'),
  name: type('string').describe('Name of symbol'),
  currency: type('string').describe(
    'Currency of the instrument according to the ISO 4217 standard',
  ),
  exchange: type('string').describe('Exchange where instrument is traded'),
  mic_code: type('string').describe('Market identifier code (MIC) under ISO 10383 standard'),
  exchange_timezone: type('string').describe('Timezone of the exchange'),
}).describe('Meta information about the financial instrument')

export type GetFundHolders200ResponseMeta = typeof GetFundHolders200ResponseMetaSchema.infer

export const GetFundHolders200ResponseSchema = type({
  meta: GetFundHolders200ResponseMetaSchema,
  fund_holders: type(FundHolderItemSchema)
    .array()
    .describe('List of fund holders for the financial instrument'),
})

export type GetFundHolders200Response = typeof GetFundHolders200ResponseSchema.infer

export const GetFunds200ResponseResultSchema = type({
  count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total number of matching instruments'),
  list: type(FundResponseItemSchema).array().describe('List of funds'),
})

export type GetFunds200ResponseResult = typeof GetFunds200ResponseResultSchema.infer

export const GetFunds200ResponseSchema = type({
  result: GetFunds200ResponseResultSchema,
  status: type('string').describe('Status of the response'),
})

export type GetFunds200Response = typeof GetFunds200ResponseSchema.infer

export const GetGrowthEstimates200ResponseGrowthEstimatesSchema = type({
  'current_quarter?': type('number').describe(
    'Estimated EPS growth for the current quarter vs a year ago, as a decimal (0.1 = 10%)',
  ),
  'next_quarter?': type('number').describe(
    'Estimated EPS growth for the next quarter vs a year ago, as a decimal (0.1 = 10%)',
  ),
  'current_year?': type('number').describe(
    'Estimated EPS growth for the current fiscal year vs a year ago, as a decimal (0.1 = 10%)',
  ),
  'next_year?': type('number').describe(
    'Estimated EPS growth for the next fiscal year vs a year ago, as a decimal (0.1 = 10%)',
  ),
  'next_5_years_pa?': type('number').describe(
    "Estimated annual EPS growth over the next 5 years, as a decimal (0.1 = 10%). Derived from consensus EPS estimates for the current and next fiscal year, converging to the company's historical 5-year growth; not a separate long-term analyst consensus. `null` if fewer than 3 analysts cover the company.",
  ),
  'past_5_years_pa?': type('number').describe(
    'Annual EPS growth over the past 5 years, as a decimal (0.1 = 10%)',
  ),
}).describe('Growth estimates data')

export type GetGrowthEstimates200ResponseGrowthEstimates =
  typeof GetGrowthEstimates200ResponseGrowthEstimatesSchema.infer

export const GetGrowthEstimates200ResponseSchema = type({
  meta: GetEarningsEstimate200ResponseMetaSchema,
  'growth_estimates?': GetGrowthEstimates200ResponseGrowthEstimatesSchema,
  status: type('string').describe('Status of the request'),
})

export type GetGrowthEstimates200Response = typeof GetGrowthEstimates200ResponseSchema.infer

export const GetTimeSeriesHeikinashiCandles200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
}).describe('Technical indicator information')

export type GetTimeSeriesHeikinashiCandles200ResponseMetaIndicator =
  typeof GetTimeSeriesHeikinashiCandles200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesHeikinashiCandles200ResponseMetaSchema = type(
  TimeSeriesIndicatorMetaSchema,
)
  .and(type({ 'indicator?': GetTimeSeriesHeikinashiCandles200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesHeikinashiCandles200ResponseMeta =
  typeof GetTimeSeriesHeikinashiCandles200ResponseMetaSchema.infer

export const GetTimeSeriesHeikinashiCandles200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  heikinhighs: type('string').describe('Heikin-Ashi highs value'),
  heikinopens: type('string').describe('Heikin-Ashi opens value'),
  heikincloses: type('string').describe('Heikin-Ashi closes value'),
  heikinlows: type('string').describe('Heikin-Ashi lows value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesHeikinashiCandles200ResponseValuesInner =
  typeof GetTimeSeriesHeikinashiCandles200ResponseValuesInnerSchema.infer

export const GetTimeSeriesHeikinashiCandles200ResponseSchema = type({
  meta: GetTimeSeriesHeikinashiCandles200ResponseMetaSchema,
  values: type(GetTimeSeriesHeikinashiCandles200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesHeikinashiCandles200Response =
  typeof GetTimeSeriesHeikinashiCandles200ResponseSchema.infer

export const GetTimeSeriesHlc3200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
}).describe('Technical indicator information')

export type GetTimeSeriesHlc3200ResponseMetaIndicator =
  typeof GetTimeSeriesHlc3200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesHlc3200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesHlc3200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesHlc3200ResponseMeta = typeof GetTimeSeriesHlc3200ResponseMetaSchema.infer

export const GetTimeSeriesHlc3200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  hlc3: type('string').describe('hlc3 value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesHlc3200ResponseValuesInner =
  typeof GetTimeSeriesHlc3200ResponseValuesInnerSchema.infer

export const GetTimeSeriesHlc3200ResponseSchema = type({
  meta: GetTimeSeriesHlc3200ResponseMetaSchema,
  values: type(GetTimeSeriesHlc3200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesHlc3200Response = typeof GetTimeSeriesHlc3200ResponseSchema.infer

export const GetTimeSeriesHtDcPeriod200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
}).describe('Technical indicator information')

export type GetTimeSeriesHtDcPeriod200ResponseMetaIndicator =
  typeof GetTimeSeriesHtDcPeriod200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesHtDcPeriod200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesHtDcPeriod200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesHtDcPeriod200ResponseMeta =
  typeof GetTimeSeriesHtDcPeriod200ResponseMetaSchema.infer

export const GetTimeSeriesHtDcPeriod200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  ht_dcperiod: type('string').describe('ht_dcperiod value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesHtDcPeriod200ResponseValuesInner =
  typeof GetTimeSeriesHtDcPeriod200ResponseValuesInnerSchema.infer

export const GetTimeSeriesHtDcPeriod200ResponseSchema = type({
  meta: GetTimeSeriesHtDcPeriod200ResponseMetaSchema,
  values: type(GetTimeSeriesHtDcPeriod200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesHtDcPeriod200Response =
  typeof GetTimeSeriesHtDcPeriod200ResponseSchema.infer

export const GetTimeSeriesHtDcPhase200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
}).describe('Technical indicator information')

export type GetTimeSeriesHtDcPhase200ResponseMetaIndicator =
  typeof GetTimeSeriesHtDcPhase200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesHtDcPhase200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesHtDcPhase200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesHtDcPhase200ResponseMeta =
  typeof GetTimeSeriesHtDcPhase200ResponseMetaSchema.infer

export const GetTimeSeriesHtDcPhase200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  ht_dcphase: type('string').describe('HT_DCPHASE value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesHtDcPhase200ResponseValuesInner =
  typeof GetTimeSeriesHtDcPhase200ResponseValuesInnerSchema.infer

export const GetTimeSeriesHtDcPhase200ResponseSchema = type({
  meta: GetTimeSeriesHtDcPhase200ResponseMetaSchema,
  values: type(GetTimeSeriesHtDcPhase200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesHtDcPhase200Response = typeof GetTimeSeriesHtDcPhase200ResponseSchema.infer

export const GetTimeSeriesHtPhasor200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
}).describe('Technical indicator information')

export type GetTimeSeriesHtPhasor200ResponseMetaIndicator =
  typeof GetTimeSeriesHtPhasor200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesHtPhasor200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesHtPhasor200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesHtPhasor200ResponseMeta =
  typeof GetTimeSeriesHtPhasor200ResponseMetaSchema.infer

export const GetTimeSeriesHtPhasor200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  in_phase: type('string').describe('In_phase value'),
  quadrature: type('string').describe('Quadrature value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesHtPhasor200ResponseValuesInner =
  typeof GetTimeSeriesHtPhasor200ResponseValuesInnerSchema.infer

export const GetTimeSeriesHtPhasor200ResponseSchema = type({
  meta: GetTimeSeriesHtPhasor200ResponseMetaSchema,
  values: type(GetTimeSeriesHtPhasor200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesHtPhasor200Response = typeof GetTimeSeriesHtPhasor200ResponseSchema.infer

export const GetTimeSeriesHtSine200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
}).describe('Technical indicator information')

export type GetTimeSeriesHtSine200ResponseMetaIndicator =
  typeof GetTimeSeriesHtSine200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesHtSine200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesHtSine200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesHtSine200ResponseMeta =
  typeof GetTimeSeriesHtSine200ResponseMetaSchema.infer

export const GetTimeSeriesHtSine200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  ht_sine: type('string').describe('ht_sine value'),
  ht_leadsine: type('string').describe('ht_leadsine value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesHtSine200ResponseValuesInner =
  typeof GetTimeSeriesHtSine200ResponseValuesInnerSchema.infer

export const GetTimeSeriesHtSine200ResponseSchema = type({
  meta: GetTimeSeriesHtSine200ResponseMetaSchema,
  values: type(GetTimeSeriesHtSine200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesHtSine200Response = typeof GetTimeSeriesHtSine200ResponseSchema.infer

export const GetTimeSeriesHtTrendline200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
}).describe('Technical indicator information')

export type GetTimeSeriesHtTrendline200ResponseMetaIndicator =
  typeof GetTimeSeriesHtTrendline200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesHtTrendline200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesHtTrendline200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesHtTrendline200ResponseMeta =
  typeof GetTimeSeriesHtTrendline200ResponseMetaSchema.infer

export const GetTimeSeriesHtTrendline200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  ht_trendline: type('string').describe('HT_TRENDLINE value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesHtTrendline200ResponseValuesInner =
  typeof GetTimeSeriesHtTrendline200ResponseValuesInnerSchema.infer

export const GetTimeSeriesHtTrendline200ResponseSchema = type({
  meta: GetTimeSeriesHtTrendline200ResponseMetaSchema,
  values: type(GetTimeSeriesHtTrendline200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesHtTrendline200Response =
  typeof GetTimeSeriesHtTrendline200ResponseSchema.infer

export const GetTimeSeriesHtTrendMode200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
}).describe('Technical indicator information')

export type GetTimeSeriesHtTrendMode200ResponseMetaIndicator =
  typeof GetTimeSeriesHtTrendMode200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesHtTrendMode200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesHtTrendMode200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesHtTrendMode200ResponseMeta =
  typeof GetTimeSeriesHtTrendMode200ResponseMetaSchema.infer

export const GetTimeSeriesHtTrendMode200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  ht_trendmode: type('string').describe('ht_trendmode value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesHtTrendMode200ResponseValuesInner =
  typeof GetTimeSeriesHtTrendMode200ResponseValuesInnerSchema.infer

export const GetTimeSeriesHtTrendMode200ResponseSchema = type({
  meta: GetTimeSeriesHtTrendMode200ResponseMetaSchema,
  values: type(GetTimeSeriesHtTrendMode200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesHtTrendMode200Response =
  typeof GetTimeSeriesHtTrendMode200ResponseSchema.infer

export const GetTimeSeriesIchimoku200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  conversion_line_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The time period used for generating the conversation line'),
  base_line_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The time period used for generating the base line'),
  leading_span_b_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The time period used for generating the leading span B line'),
  lagging_span_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The time period used for generating the lagging span line'),
  include_ahead_span_period: type('boolean').describe(
    'Indicates whether to include ahead span period',
  ),
}).describe('Technical indicator information')

export type GetTimeSeriesIchimoku200ResponseMetaIndicator =
  typeof GetTimeSeriesIchimoku200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesIchimoku200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesIchimoku200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesIchimoku200ResponseMeta =
  typeof GetTimeSeriesIchimoku200ResponseMetaSchema.infer

export const GetTimeSeriesIchimoku200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  'tenkan_sen?': type('string').describe('Tenkan-sen value'),
  'kijun_sen?': type('string').describe('Kijun-sen value'),
  senkou_span_a: type('string').describe('Senkou span A value'),
  senkou_span_b: type('string').describe('Senkou span B value'),
  'chikou_span?': type('string').describe('Chikou span value'),
})

export type GetTimeSeriesIchimoku200ResponseValuesInner =
  typeof GetTimeSeriesIchimoku200ResponseValuesInnerSchema.infer

export const GetTimeSeriesIchimoku200ResponseSchema = type({
  meta: GetTimeSeriesIchimoku200ResponseMetaSchema,
  values: type(GetTimeSeriesIchimoku200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesIchimoku200Response = typeof GetTimeSeriesIchimoku200ResponseSchema.infer

export const GetIncomeStatement200ResponseMetaSchema = type({
  symbol: type('string').describe('Symbol ticker of the instrument'),
  name: type('string').describe('Name of the company'),
  currency: type('string').describe(
    'Currency of the instrument according to the ISO 4217 standard',
  ),
  exchange: type('string').describe('Exchange where the instrument is traded'),
  mic_code: type('string').describe('Market identifier code (MIC) under ISO 10383 standard'),
  exchange_timezone: type('string').describe('Exchange timezone'),
  period: type('string').describe('Period of the income statement (Annual or Quarterly)'),
}).describe('Meta information about the instrument')

export type GetIncomeStatement200ResponseMeta = typeof GetIncomeStatement200ResponseMetaSchema.infer

export const GetIncomeStatement200ResponseSchema = type({
  meta: GetIncomeStatement200ResponseMetaSchema,
  'income_statement?': type(IncomeStatementBlockSchema).array().describe('Income statement data'),
})

export type GetIncomeStatement200Response = typeof GetIncomeStatement200ResponseSchema.infer

export const GetIncomeStatementConsolidated200ResponseSchema = type({
  'income_statement?': type(IncomeStatementItemSchema).array().describe('Income statement data'),
  'status?': type('string').describe('Response status'),
})

export type GetIncomeStatementConsolidated200Response =
  typeof GetIncomeStatementConsolidated200ResponseSchema.infer

export const GetInsiderTransactions200ResponseMetaSchema = type({
  symbol: type('string').describe('Ticker symbol of instrument'),
  name: type('string').describe('Name of the company'),
  currency: type('string').describe(
    'Currency of the instrument according to the ISO 4217 standard',
  ),
  exchange: type('string').describe('Exchange where instrument is traded'),
  mic_code: type('string').describe('Market identifier code (MIC) under ISO 10383 standard'),
  exchange_timezone: type('string').describe('Timezone of the exchange'),
}).describe('Metadata about the instrument')

export type GetInsiderTransactions200ResponseMeta =
  typeof GetInsiderTransactions200ResponseMetaSchema.infer

export const GetInsiderTransactions200ResponseInsiderTransactionsInnerSchema = type({
  full_name: type('string').describe(
    'Full name of an individual, including first name, middle name, last name, and suffix',
  ),
  position: type('string').describe('Job position of insider'),
  date_reported: type('string').describe('Date the transaction was reported'),
  'is_direct?': type('boolean').describe('`true` if direct, `false` if indirect'),
  'shares?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('As per report the number of shares acquired or disposed of the transaction'),
  'value?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Represents the value of transaction, calculated as price multiplied by the volume'),
  description: type('string').describe(
    'Exact price or price range of the transaction if available',
  ),
})

export type GetInsiderTransactions200ResponseInsiderTransactionsInner =
  typeof GetInsiderTransactions200ResponseInsiderTransactionsInnerSchema.infer

export const GetInsiderTransactions200ResponseSchema = type({
  meta: GetInsiderTransactions200ResponseMetaSchema,
  insider_transactions: type(GetInsiderTransactions200ResponseInsiderTransactionsInnerSchema)
    .array()
    .describe('List of insider transactions'),
})

export type GetInsiderTransactions200Response = typeof GetInsiderTransactions200ResponseSchema.infer

export const GetInstitutionalHolders200ResponseSchema = type({
  meta: GetFundHolders200ResponseMetaSchema,
  institutional_holders: type(InstitutionalHolderItemSchema)
    .array()
    .describe('List of institutional holders for the financial instrument'),
})

export type GetInstitutionalHolders200Response =
  typeof GetInstitutionalHolders200ResponseSchema.infer

export const GetInstrumentType200ResponseSchema = type({
  result: type('string[]').describe('List of instrument types available at Twelve Data API.'),
  status: type('string').describe('Status of the response'),
})

export type GetInstrumentType200Response = typeof GetInstrumentType200ResponseSchema.infer

export const GetIntervals200ResponseSchema = type({
  data: type('string[]').describe('List of available intervals'),
  status: type('string').describe('Status of the response'),
})

export type GetIntervals200Response = typeof GetIntervals200ResponseSchema.infer

export const GetIpoCalendar200ResponseValueInnerSchema = type({
  symbol: type('string').describe('Ticker of the company'),
  name: type('string').describe('Name of the company'),
  exchange: type('string').describe('Exchange name where the company is listed'),
  mic_code: type('string').describe('Market Identifier Code (MIC) under ISO 10383 standard'),
  'price_range_low?': type('number').describe('The lower bound of stock price range if available'),
  'price_range_high?': type('number').describe('The upper bound of stock price range if available'),
  'offer_price?': type('number').describe('Initial offer price if available'),
  currency: type('string').describe('Currency of the stock'),
  'shares?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of shares, if available'),
})

export type GetIpoCalendar200ResponseValueInner =
  typeof GetIpoCalendar200ResponseValueInnerSchema.infer

export const GetTimeSeriesKama200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of periods to average over'),
}).describe('Technical indicator information')

export type GetTimeSeriesKama200ResponseMetaIndicator =
  typeof GetTimeSeriesKama200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesKama200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesKama200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesKama200ResponseMeta = typeof GetTimeSeriesKama200ResponseMetaSchema.infer

export const GetTimeSeriesKama200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  kama: type('string').describe('Kama value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesKama200ResponseValuesInner =
  typeof GetTimeSeriesKama200ResponseValuesInnerSchema.infer

export const GetTimeSeriesKama200ResponseSchema = type({
  meta: GetTimeSeriesKama200ResponseMetaSchema,
  values: type(GetTimeSeriesKama200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesKama200Response = typeof GetTimeSeriesKama200ResponseSchema.infer

export const GetTimeSeriesKeltner200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of periods to average over'),
  atr_time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The time period used for calculating the Average True Range'),
  multiplier: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe("The factor used to adjust the indicator's sensitivity"),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
  ma_type: type('string').describe('The type of moving average used'),
}).describe('Technical indicator information')

export type GetTimeSeriesKeltner200ResponseMetaIndicator =
  typeof GetTimeSeriesKeltner200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesKeltner200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesKeltner200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesKeltner200ResponseMeta =
  typeof GetTimeSeriesKeltner200ResponseMetaSchema.infer

export const GetTimeSeriesKeltner200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  upper_line: type('string').describe('Upper line value'),
  middle_line: type('string').describe('Middle line value'),
  lower_line: type('string').describe('Lower line value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesKeltner200ResponseValuesInner =
  typeof GetTimeSeriesKeltner200ResponseValuesInnerSchema.infer

export const GetTimeSeriesKeltner200ResponseSchema = type({
  meta: GetTimeSeriesKeltner200ResponseMetaSchema,
  values: type(GetTimeSeriesKeltner200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesKeltner200Response = typeof GetTimeSeriesKeltner200ResponseSchema.infer

export const GetKeyExecutives200ResponseMetaSchema = type({
  symbol: type('string').describe('Ticker symbol of instrument'),
  name: type('string').describe('Name of the company'),
  currency: type('string').describe('Currency code in which the instrument is denominated'),
  exchange: type('string').describe('Exchange where instrument is traded'),
  mic_code: type('string').describe('Market identifier code (MIC) under ISO 10383 standard'),
  exchange_timezone: type('string').describe('Timezone of the exchange'),
}).describe('Meta information about the instrument')

export type GetKeyExecutives200ResponseMeta = typeof GetKeyExecutives200ResponseMetaSchema.infer

export const GetKeyExecutives200ResponseKeyExecutivesInnerSchema = type({
  name: type('string').describe(
    'Full name of an executive, including first name, middle name, last name, and suffix',
  ),
  title: type('string').describe('Refers to job title'),
  'age?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Current age of an executive if available'),
  'year_born?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Year of birth of an executive if available'),
  'pay?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total salary of an executive if available'),
})

export type GetKeyExecutives200ResponseKeyExecutivesInner =
  typeof GetKeyExecutives200ResponseKeyExecutivesInnerSchema.infer

export const GetKeyExecutives200ResponseSchema = type({
  meta: GetKeyExecutives200ResponseMetaSchema,
  'key_executives?': type(GetKeyExecutives200ResponseKeyExecutivesInnerSchema)
    .array()
    .describe('List of key executives'),
})

export type GetKeyExecutives200Response = typeof GetKeyExecutives200ResponseSchema.infer

export const GetTimeSeriesKst200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  roc_period_1: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The time period for the first Rate of Change calculation'),
  roc_period_2: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The time period for the second Rate of Change calculation'),
  roc_period_3: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The time period for the third Rate of Change calculation'),
  roc_period_4: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The time period for the forth Rate of Change calculation'),
  sma_period_1: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The time period for the first Simple Moving Average'),
  sma_period_2: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The time period for the second Simple Moving Average'),
  sma_period_3: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The time period for the third Simple Moving Average'),
  sma_period_4: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The time period for the forth Simple Moving Average'),
  signal_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The time period used for generating the signal line'),
}).describe('Technical indicator information')

export type GetTimeSeriesKst200ResponseMetaIndicator =
  typeof GetTimeSeriesKst200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesKst200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesKst200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesKst200ResponseMeta = typeof GetTimeSeriesKst200ResponseMetaSchema.infer

export const GetTimeSeriesKst200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  kst: type('string').describe('KST value'),
  kst_signal: type('string').describe('KST signal value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesKst200ResponseValuesInner =
  typeof GetTimeSeriesKst200ResponseValuesInnerSchema.infer

export const GetTimeSeriesKst200ResponseSchema = type({
  meta: GetTimeSeriesKst200ResponseMetaSchema,
  values: type(GetTimeSeriesKst200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesKst200Response = typeof GetTimeSeriesKst200ResponseSchema.infer

export const GetLastChanges200ResponsePaginationSchema = type({
  current_page: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Current page number'),
  per_page: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Records per page'),
}).describe('Pagination information')

export type GetLastChanges200ResponsePagination =
  typeof GetLastChanges200ResponsePaginationSchema.infer

export const GetLastChanges200ResponseSchema = type({
  pagination: GetLastChanges200ResponsePaginationSchema,
  data: type(LastChangeResponseItemSchema)
    .array()
    .describe('Data contains the list of last changes'),
})

export type GetLastChanges200Response = typeof GetLastChanges200ResponseSchema.infer

export const GetTimeSeriesLinearReg200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of periods to average over'),
}).describe('Technical indicator information')

export type GetTimeSeriesLinearReg200ResponseMetaIndicator =
  typeof GetTimeSeriesLinearReg200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesLinearReg200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesLinearReg200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesLinearReg200ResponseMeta =
  typeof GetTimeSeriesLinearReg200ResponseMetaSchema.infer

export const GetTimeSeriesLinearReg200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  linearreg: type('string').describe('linearreg value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesLinearReg200ResponseValuesInner =
  typeof GetTimeSeriesLinearReg200ResponseValuesInnerSchema.infer

export const GetTimeSeriesLinearReg200ResponseSchema = type({
  meta: GetTimeSeriesLinearReg200ResponseMetaSchema,
  values: type(GetTimeSeriesLinearReg200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesLinearReg200Response = typeof GetTimeSeriesLinearReg200ResponseSchema.infer

export const GetTimeSeriesLinearRegAngle200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of periods to average over'),
}).describe('Technical indicator information')

export type GetTimeSeriesLinearRegAngle200ResponseMetaIndicator =
  typeof GetTimeSeriesLinearRegAngle200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesLinearRegAngle200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesLinearRegAngle200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesLinearRegAngle200ResponseMeta =
  typeof GetTimeSeriesLinearRegAngle200ResponseMetaSchema.infer

export const GetTimeSeriesLinearRegAngle200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  linearregangle: type('string').describe('Linear regression angle value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesLinearRegAngle200ResponseValuesInner =
  typeof GetTimeSeriesLinearRegAngle200ResponseValuesInnerSchema.infer

export const GetTimeSeriesLinearRegAngle200ResponseSchema = type({
  meta: GetTimeSeriesLinearRegAngle200ResponseMetaSchema,
  values: type(GetTimeSeriesLinearRegAngle200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesLinearRegAngle200Response =
  typeof GetTimeSeriesLinearRegAngle200ResponseSchema.infer

export const GetTimeSeriesLinearRegIntercept200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of periods to average over'),
}).describe('Technical indicator information')

export type GetTimeSeriesLinearRegIntercept200ResponseMetaIndicator =
  typeof GetTimeSeriesLinearRegIntercept200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesLinearRegIntercept200ResponseMetaSchema = type(
  TimeSeriesIndicatorMetaSchema,
)
  .and(type({ 'indicator?': GetTimeSeriesLinearRegIntercept200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesLinearRegIntercept200ResponseMeta =
  typeof GetTimeSeriesLinearRegIntercept200ResponseMetaSchema.infer

export const GetTimeSeriesLinearRegIntercept200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  linearregintercept: type('string').describe('Linear Regression Intercept value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesLinearRegIntercept200ResponseValuesInner =
  typeof GetTimeSeriesLinearRegIntercept200ResponseValuesInnerSchema.infer

export const GetTimeSeriesLinearRegIntercept200ResponseSchema = type({
  meta: GetTimeSeriesLinearRegIntercept200ResponseMetaSchema,
  values: type(GetTimeSeriesLinearRegIntercept200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesLinearRegIntercept200Response =
  typeof GetTimeSeriesLinearRegIntercept200ResponseSchema.infer

export const GetTimeSeriesLinearRegSlope200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of periods to average over'),
}).describe('Technical indicator information')

export type GetTimeSeriesLinearRegSlope200ResponseMetaIndicator =
  typeof GetTimeSeriesLinearRegSlope200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesLinearRegSlope200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesLinearRegSlope200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesLinearRegSlope200ResponseMeta =
  typeof GetTimeSeriesLinearRegSlope200ResponseMetaSchema.infer

export const GetTimeSeriesLinearRegSlope200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  linearregslope: type('string').describe('linearregslope value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesLinearRegSlope200ResponseValuesInner =
  typeof GetTimeSeriesLinearRegSlope200ResponseValuesInnerSchema.infer

export const GetTimeSeriesLinearRegSlope200ResponseSchema = type({
  meta: GetTimeSeriesLinearRegSlope200ResponseMetaSchema,
  values: type(GetTimeSeriesLinearRegSlope200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesLinearRegSlope200Response =
  typeof GetTimeSeriesLinearRegSlope200ResponseSchema.infer

export const GetTimeSeriesLn200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
}).describe('Technical indicator information')

export type GetTimeSeriesLn200ResponseMetaIndicator =
  typeof GetTimeSeriesLn200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesLn200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesLn200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesLn200ResponseMeta = typeof GetTimeSeriesLn200ResponseMetaSchema.infer

export const GetTimeSeriesLn200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  ln: type('string').describe('Natural logarithm value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesLn200ResponseValuesInner =
  typeof GetTimeSeriesLn200ResponseValuesInnerSchema.infer

export const GetTimeSeriesLn200ResponseSchema = type({
  meta: GetTimeSeriesLn200ResponseMetaSchema,
  values: type(GetTimeSeriesLn200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesLn200Response = typeof GetTimeSeriesLn200ResponseSchema.infer

export const GetTimeSeriesLog10200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
}).describe('Technical indicator information')

export type GetTimeSeriesLog10200ResponseMetaIndicator =
  typeof GetTimeSeriesLog10200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesLog10200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesLog10200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesLog10200ResponseMeta = typeof GetTimeSeriesLog10200ResponseMetaSchema.infer

export const GetTimeSeriesLog10200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  log10: type('string').describe('Log10 value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesLog10200ResponseValuesInner =
  typeof GetTimeSeriesLog10200ResponseValuesInnerSchema.infer

export const GetTimeSeriesLog10200ResponseSchema = type({
  meta: GetTimeSeriesLog10200ResponseMetaSchema,
  values: type(GetTimeSeriesLog10200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesLog10200Response = typeof GetTimeSeriesLog10200ResponseSchema.infer

export const GetLogo200ResponseMetaSchema = type({
  symbol: type('string').describe('The ticker symbol of an instrument'),
  'exchange?': type('string').describe(
    'The exchange where the instrument is traded (for `crypto` only)',
  ),
}).describe('Meta information about the instrument')

export type GetLogo200ResponseMeta = typeof GetLogo200ResponseMetaSchema.infer

export const GetLogo200ResponseSchema = type({
  meta: GetLogo200ResponseMetaSchema,
  'url?': type('string').describe('Link to download the logo (for stocks only)'),
  'logo_base?': type('string').describe(
    'Link to download the base currency logo (for `forex` and `crypto` only)',
  ),
  'logo_quote?': type('string').describe(
    'Link to download the quote currency logo (for `forex` and `crypto` only)',
  ),
})

export type GetLogo200Response = typeof GetLogo200ResponseSchema.infer

export const GetTimeSeriesMa200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of periods to average over'),
  ma_type: type('string').describe('The type of moving average used'),
}).describe('Technical indicator information')

export type GetTimeSeriesMa200ResponseMetaIndicator =
  typeof GetTimeSeriesMa200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesMa200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesMa200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesMa200ResponseMeta = typeof GetTimeSeriesMa200ResponseMetaSchema.infer

export const GetTimeSeriesMa200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  ma: type('string').describe('MA value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesMa200ResponseValuesInner =
  typeof GetTimeSeriesMa200ResponseValuesInnerSchema.infer

export const GetTimeSeriesMa200ResponseSchema = type({
  meta: GetTimeSeriesMa200ResponseMetaSchema,
  values: type(GetTimeSeriesMa200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesMa200Response = typeof GetTimeSeriesMa200ResponseSchema.infer

export const GetTimeSeriesMacd200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
  fast_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Fast period value'),
  slow_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Slow period value'),
  signal_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Signal period value'),
}).describe('Technical indicator information')

export type GetTimeSeriesMacd200ResponseMetaIndicator =
  typeof GetTimeSeriesMacd200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesMacd200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesMacd200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesMacd200ResponseMeta = typeof GetTimeSeriesMacd200ResponseMetaSchema.infer

export const GetTimeSeriesMacd200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  macd: type('string').describe('MACD value'),
  macd_signal: type('string').describe('MACD signal line value'),
  macd_hist: type('string').describe('MACD histogram value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesMacd200ResponseValuesInner =
  typeof GetTimeSeriesMacd200ResponseValuesInnerSchema.infer

export const GetTimeSeriesMacd200ResponseSchema = type({
  meta: GetTimeSeriesMacd200ResponseMetaSchema,
  values: type(GetTimeSeriesMacd200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesMacd200Response = typeof GetTimeSeriesMacd200ResponseSchema.infer

export const GetTimeSeriesMacdSlope200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
  fast_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The shorter time period for calculation'),
  slow_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The longer time period for calculation'),
  signal_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The time period used for generating the signal line'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The time period used for calculation in the indicator'),
}).describe('Technical indicator information')

export type GetTimeSeriesMacdSlope200ResponseMetaIndicator =
  typeof GetTimeSeriesMacdSlope200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesMacdSlope200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesMacdSlope200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesMacdSlope200ResponseMeta =
  typeof GetTimeSeriesMacdSlope200ResponseMetaSchema.infer

export const GetTimeSeriesMacdSlope200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  macd_slope: type('string').describe('MACD slope value'),
  macd_signal_slope: type('string').describe('MACD signal slope value'),
  macd_hist_slope: type('string').describe('MACD histogram slope value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesMacdSlope200ResponseValuesInner =
  typeof GetTimeSeriesMacdSlope200ResponseValuesInnerSchema.infer

export const GetTimeSeriesMacdSlope200ResponseSchema = type({
  meta: GetTimeSeriesMacdSlope200ResponseMetaSchema,
  values: type(GetTimeSeriesMacdSlope200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesMacdSlope200Response = typeof GetTimeSeriesMacdSlope200ResponseSchema.infer

export const GetTimeSeriesMacdExt200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
  fast_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The shorter time period for calculation'),
  fast_ma_type: type('string').describe('The type of fast moving average used in the calculation'),
  slow_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The longer time period for calculation'),
  slow_ma_type: type('string').describe('The type of slow moving average used in the calculation'),
  signal_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The time period used for generating the signal line'),
  signal_ma_type: type('string').describe(
    'The type of moving average used for generating the signal line',
  ),
}).describe('Technical indicator information')

export type GetTimeSeriesMacdExt200ResponseMetaIndicator =
  typeof GetTimeSeriesMacdExt200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesMacdExt200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesMacdExt200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesMacdExt200ResponseMeta =
  typeof GetTimeSeriesMacdExt200ResponseMetaSchema.infer

export const GetTimeSeriesMacdExt200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  macd: type('string').describe('MACD value'),
  macd_signal: type('string').describe('MACD signal line value'),
  macd_hist: type('string').describe('MACD histogram value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesMacdExt200ResponseValuesInner =
  typeof GetTimeSeriesMacdExt200ResponseValuesInnerSchema.infer

export const GetTimeSeriesMacdExt200ResponseSchema = type({
  meta: GetTimeSeriesMacdExt200ResponseMetaSchema,
  values: type(GetTimeSeriesMacdExt200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesMacdExt200Response = typeof GetTimeSeriesMacdExt200ResponseSchema.infer

export const GetTimeSeriesMama200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
  fast_limit: type('number').describe('The limit for the fast moving average'),
  slow_limit: type('number').describe('The limit for the slow moving average'),
}).describe('Technical indicator information')

export type GetTimeSeriesMama200ResponseMetaIndicator =
  typeof GetTimeSeriesMama200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesMama200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesMama200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesMama200ResponseMeta = typeof GetTimeSeriesMama200ResponseMetaSchema.infer

export const GetTimeSeriesMama200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  mama: type('string').describe('MAMA value'),
  fama: type('string').describe('FAMA value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesMama200ResponseValuesInner =
  typeof GetTimeSeriesMama200ResponseValuesInnerSchema.infer

export const GetTimeSeriesMama200ResponseSchema = type({
  meta: GetTimeSeriesMama200ResponseMetaSchema,
  values: type(GetTimeSeriesMama200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesMama200Response = typeof GetTimeSeriesMama200ResponseSchema.infer

export const GetMarketCap200ResponseMetaSchema = type({
  symbol: type('string').describe('Ticker of the company'),
  name: type('string').describe('Name of the company'),
  currency: type('string').describe('Currency in which instrument is traded by ISO 4217 standard'),
  exchange: type('string').describe('Exchange name where the company is listed'),
  mic_code: type('string').describe('Market Identifier Code (MIC) under ISO 10383 standard'),
  exchange_timezone: type('string').describe('Exchange timezone'),
}).describe('Meta information about the company')

export type GetMarketCap200ResponseMeta = typeof GetMarketCap200ResponseMetaSchema.infer

export const GetMarketCap200ResponseMarketCapInnerSchema = type({
  date: type('string').describe('Market capitalization date'),
  value: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Market capitalization value'),
})

export type GetMarketCap200ResponseMarketCapInner =
  typeof GetMarketCap200ResponseMarketCapInnerSchema.infer

export const GetMarketCap200ResponseSchema = type({
  meta: GetMarketCap200ResponseMetaSchema,
  market_cap: type(GetMarketCap200ResponseMarketCapInnerSchema)
    .array()
    .describe('Market capitalization values'),
})

export type GetMarketCap200Response = typeof GetMarketCap200ResponseSchema.infer

export const GetTimeSeriesMax200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of periods to average over'),
}).describe('Technical indicator information')

export type GetTimeSeriesMax200ResponseMetaIndicator =
  typeof GetTimeSeriesMax200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesMax200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesMax200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesMax200ResponseMeta = typeof GetTimeSeriesMax200ResponseMetaSchema.infer

export const GetTimeSeriesMax200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  max: type('string').describe('Max value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesMax200ResponseValuesInner =
  typeof GetTimeSeriesMax200ResponseValuesInnerSchema.infer

export const GetTimeSeriesMax200ResponseSchema = type({
  meta: GetTimeSeriesMax200ResponseMetaSchema,
  values: type(GetTimeSeriesMax200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesMax200Response = typeof GetTimeSeriesMax200ResponseSchema.infer

export const GetTimeSeriesMaxIndex200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of periods to average over'),
}).describe('Technical indicator information')

export type GetTimeSeriesMaxIndex200ResponseMetaIndicator =
  typeof GetTimeSeriesMaxIndex200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesMaxIndex200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesMaxIndex200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesMaxIndex200ResponseMeta =
  typeof GetTimeSeriesMaxIndex200ResponseMetaSchema.infer

export const GetTimeSeriesMaxIndex200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  maxidx: type('string').describe('maxidx value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesMaxIndex200ResponseValuesInner =
  typeof GetTimeSeriesMaxIndex200ResponseValuesInnerSchema.infer

export const GetTimeSeriesMaxIndex200ResponseSchema = type({
  meta: GetTimeSeriesMaxIndex200ResponseMetaSchema,
  values: type(GetTimeSeriesMaxIndex200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesMaxIndex200Response = typeof GetTimeSeriesMaxIndex200ResponseSchema.infer

export const GetTimeSeriesMcGinleyDynamic200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of periods to average over'),
}).describe('Technical indicator information')

export type GetTimeSeriesMcGinleyDynamic200ResponseMetaIndicator =
  typeof GetTimeSeriesMcGinleyDynamic200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesMcGinleyDynamic200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesMcGinleyDynamic200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesMcGinleyDynamic200ResponseMeta =
  typeof GetTimeSeriesMcGinleyDynamic200ResponseMetaSchema.infer

export const GetTimeSeriesMcGinleyDynamic200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  mcginley_dynamic: type('string').describe('McGinley Dynamic value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesMcGinleyDynamic200ResponseValuesInner =
  typeof GetTimeSeriesMcGinleyDynamic200ResponseValuesInnerSchema.infer

export const GetTimeSeriesMcGinleyDynamic200ResponseSchema = type({
  meta: GetTimeSeriesMcGinleyDynamic200ResponseMetaSchema,
  values: type(GetTimeSeriesMcGinleyDynamic200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesMcGinleyDynamic200Response =
  typeof GetTimeSeriesMcGinleyDynamic200ResponseSchema.infer

export const GetTimeSeriesMedPrice200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
}).describe('Technical indicator information')

export type GetTimeSeriesMedPrice200ResponseMetaIndicator =
  typeof GetTimeSeriesMedPrice200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesMedPrice200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesMedPrice200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesMedPrice200ResponseMeta =
  typeof GetTimeSeriesMedPrice200ResponseMetaSchema.infer

export const GetTimeSeriesMedPrice200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  medprice: type('string').describe('Medprice value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesMedPrice200ResponseValuesInner =
  typeof GetTimeSeriesMedPrice200ResponseValuesInnerSchema.infer

export const GetTimeSeriesMedPrice200ResponseSchema = type({
  meta: GetTimeSeriesMedPrice200ResponseMetaSchema,
  values: type(GetTimeSeriesMedPrice200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesMedPrice200Response = typeof GetTimeSeriesMedPrice200ResponseSchema.infer

export const GetTimeSeriesMfi200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of periods to average over'),
}).describe('Technical indicator information')

export type GetTimeSeriesMfi200ResponseMetaIndicator =
  typeof GetTimeSeriesMfi200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesMfi200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesMfi200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesMfi200ResponseMeta = typeof GetTimeSeriesMfi200ResponseMetaSchema.infer

export const GetTimeSeriesMfi200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  mfi: type('string').describe('MFI value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesMfi200ResponseValuesInner =
  typeof GetTimeSeriesMfi200ResponseValuesInnerSchema.infer

export const GetTimeSeriesMfi200ResponseSchema = type({
  meta: GetTimeSeriesMfi200ResponseMetaSchema,
  values: type(GetTimeSeriesMfi200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesMfi200Response = typeof GetTimeSeriesMfi200ResponseSchema.infer

export const GetTimeSeriesMidPoint200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of periods to average over'),
}).describe('Technical indicator information')

export type GetTimeSeriesMidPoint200ResponseMetaIndicator =
  typeof GetTimeSeriesMidPoint200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesMidPoint200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesMidPoint200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesMidPoint200ResponseMeta =
  typeof GetTimeSeriesMidPoint200ResponseMetaSchema.infer

export const GetTimeSeriesMidPoint200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  midpoint: type('string').describe('Midpoint value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesMidPoint200ResponseValuesInner =
  typeof GetTimeSeriesMidPoint200ResponseValuesInnerSchema.infer

export const GetTimeSeriesMidPoint200ResponseSchema = type({
  meta: GetTimeSeriesMidPoint200ResponseMetaSchema,
  values: type(GetTimeSeriesMidPoint200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesMidPoint200Response = typeof GetTimeSeriesMidPoint200ResponseSchema.infer

export const GetTimeSeriesMidPrice200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The time period used for calculation in the indicator'),
}).describe('Technical indicator information')

export type GetTimeSeriesMidPrice200ResponseMetaIndicator =
  typeof GetTimeSeriesMidPrice200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesMidPrice200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesMidPrice200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesMidPrice200ResponseMeta =
  typeof GetTimeSeriesMidPrice200ResponseMetaSchema.infer

export const GetTimeSeriesMidPrice200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  midprice: type('string').describe('Midprice value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesMidPrice200ResponseValuesInner =
  typeof GetTimeSeriesMidPrice200ResponseValuesInnerSchema.infer

export const GetTimeSeriesMidPrice200ResponseSchema = type({
  meta: GetTimeSeriesMidPrice200ResponseMetaSchema,
  values: type(GetTimeSeriesMidPrice200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesMidPrice200Response = typeof GetTimeSeriesMidPrice200ResponseSchema.infer

export const GetTimeSeriesMin200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of periods to average over'),
}).describe('Technical indicator information')

export type GetTimeSeriesMin200ResponseMetaIndicator =
  typeof GetTimeSeriesMin200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesMin200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesMin200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesMin200ResponseMeta = typeof GetTimeSeriesMin200ResponseMetaSchema.infer

export const GetTimeSeriesMin200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  min: type('string').describe('Min value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesMin200ResponseValuesInner =
  typeof GetTimeSeriesMin200ResponseValuesInnerSchema.infer

export const GetTimeSeriesMin200ResponseSchema = type({
  meta: GetTimeSeriesMin200ResponseMetaSchema,
  values: type(GetTimeSeriesMin200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesMin200Response = typeof GetTimeSeriesMin200ResponseSchema.infer

export const GetTimeSeriesMinIndex200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of periods to average over'),
}).describe('Technical indicator information')

export type GetTimeSeriesMinIndex200ResponseMetaIndicator =
  typeof GetTimeSeriesMinIndex200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesMinIndex200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesMinIndex200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesMinIndex200ResponseMeta =
  typeof GetTimeSeriesMinIndex200ResponseMetaSchema.infer

export const GetTimeSeriesMinIndex200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  minidx: type('string').describe('Index of lowest value over period'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesMinIndex200ResponseValuesInner =
  typeof GetTimeSeriesMinIndex200ResponseValuesInnerSchema.infer

export const GetTimeSeriesMinIndex200ResponseSchema = type({
  meta: GetTimeSeriesMinIndex200ResponseMetaSchema,
  values: type(GetTimeSeriesMinIndex200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesMinIndex200Response = typeof GetTimeSeriesMinIndex200ResponseSchema.infer

export const GetTimeSeriesMinMax200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of periods to average over'),
}).describe('Technical indicator information')

export type GetTimeSeriesMinMax200ResponseMetaIndicator =
  typeof GetTimeSeriesMinMax200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesMinMax200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesMinMax200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesMinMax200ResponseMeta =
  typeof GetTimeSeriesMinMax200ResponseMetaSchema.infer

export const GetTimeSeriesMinMax200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  min: type('string').describe('Min value'),
  max: type('string').describe('Max value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesMinMax200ResponseValuesInner =
  typeof GetTimeSeriesMinMax200ResponseValuesInnerSchema.infer

export const GetTimeSeriesMinMax200ResponseSchema = type({
  meta: GetTimeSeriesMinMax200ResponseMetaSchema,
  values: type(GetTimeSeriesMinMax200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesMinMax200Response = typeof GetTimeSeriesMinMax200ResponseSchema.infer

export const GetTimeSeriesMinMaxIndex200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of periods to average over'),
}).describe('Technical indicator information')

export type GetTimeSeriesMinMaxIndex200ResponseMetaIndicator =
  typeof GetTimeSeriesMinMaxIndex200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesMinMaxIndex200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesMinMaxIndex200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesMinMaxIndex200ResponseMeta =
  typeof GetTimeSeriesMinMaxIndex200ResponseMetaSchema.infer

export const GetTimeSeriesMinMaxIndex200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  minidx: type('string').describe('Index of the lowest value over the specified period'),
  maxidx: type('string').describe('Index of the highest value over the specified period'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesMinMaxIndex200ResponseValuesInner =
  typeof GetTimeSeriesMinMaxIndex200ResponseValuesInnerSchema.infer

export const GetTimeSeriesMinMaxIndex200ResponseSchema = type({
  meta: GetTimeSeriesMinMaxIndex200ResponseMetaSchema,
  values: type(GetTimeSeriesMinMaxIndex200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesMinMaxIndex200Response =
  typeof GetTimeSeriesMinMaxIndex200ResponseSchema.infer

export const GetTimeSeriesMinusDI200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of periods to average over'),
}).describe('Technical indicator information')

export type GetTimeSeriesMinusDI200ResponseMetaIndicator =
  typeof GetTimeSeriesMinusDI200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesMinusDI200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesMinusDI200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesMinusDI200ResponseMeta =
  typeof GetTimeSeriesMinusDI200ResponseMetaSchema.infer

export const GetTimeSeriesMinusDI200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  minus_di: type('string').describe('Minus_di value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesMinusDI200ResponseValuesInner =
  typeof GetTimeSeriesMinusDI200ResponseValuesInnerSchema.infer

export const GetTimeSeriesMinusDI200ResponseSchema = type({
  meta: GetTimeSeriesMinusDI200ResponseMetaSchema,
  values: type(GetTimeSeriesMinusDI200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesMinusDI200Response = typeof GetTimeSeriesMinusDI200ResponseSchema.infer

export const GetTimeSeriesMinusDM200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The time period used for calculation in the indicator'),
}).describe('Technical indicator information')

export type GetTimeSeriesMinusDM200ResponseMetaIndicator =
  typeof GetTimeSeriesMinusDM200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesMinusDM200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesMinusDM200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesMinusDM200ResponseMeta =
  typeof GetTimeSeriesMinusDM200ResponseMetaSchema.infer

export const GetTimeSeriesMinusDM200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  minus_dm: type('string').describe('Minus Directional Movement value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesMinusDM200ResponseValuesInner =
  typeof GetTimeSeriesMinusDM200ResponseValuesInnerSchema.infer

export const GetTimeSeriesMinusDM200ResponseSchema = type({
  meta: GetTimeSeriesMinusDM200ResponseMetaSchema,
  values: type(GetTimeSeriesMinusDM200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesMinusDM200Response = typeof GetTimeSeriesMinusDM200ResponseSchema.infer

export const GetTimeSeriesMom200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The time period used for calculation in the indicator'),
}).describe('Technical indicator information')

export type GetTimeSeriesMom200ResponseMetaIndicator =
  typeof GetTimeSeriesMom200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesMom200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesMom200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesMom200ResponseMeta = typeof GetTimeSeriesMom200ResponseMetaSchema.infer

export const GetTimeSeriesMom200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  mom: type('string').describe('Mom value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesMom200ResponseValuesInner =
  typeof GetTimeSeriesMom200ResponseValuesInnerSchema.infer

export const GetTimeSeriesMom200ResponseSchema = type({
  meta: GetTimeSeriesMom200ResponseMetaSchema,
  values: type(GetTimeSeriesMom200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesMom200Response = typeof GetTimeSeriesMom200ResponseSchema.infer

export const GetMoneyMarketFundsList200ResponseSchema = type({
  data: type(MoneyMarketFundsListResponseListItemSchema)
    .array()
    .describe('List of money market funds'),
  count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total number of matching funds'),
  page: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Current page number'),
  page_size: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of records per page'),
  status: type('string').describe('Response status'),
})

export type GetMoneyMarketFundsList200Response =
  typeof GetMoneyMarketFundsList200ResponseSchema.infer

export const GetMoneyMarketFundsWorld200ResponseSchema = type({
  status: type('string').describe('Response status'),
  money_market_fund: MoneyMarketFundsWorldResponseItemSchema,
})

export type GetMoneyMarketFundsWorld200Response =
  typeof GetMoneyMarketFundsWorld200ResponseSchema.infer

export const GetTimeSeriesMult200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type_1: type('string').describe('Specifies the first price data type'),
  series_type_2: type('string').describe('Specifies the second price data type'),
}).describe('Technical indicator information')

export type GetTimeSeriesMult200ResponseMetaIndicator =
  typeof GetTimeSeriesMult200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesMult200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesMult200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesMult200ResponseMeta = typeof GetTimeSeriesMult200ResponseMetaSchema.infer

export const GetTimeSeriesMult200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  mult: type('string').describe('Mult value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesMult200ResponseValuesInner =
  typeof GetTimeSeriesMult200ResponseValuesInnerSchema.infer

export const GetTimeSeriesMult200ResponseSchema = type({
  meta: GetTimeSeriesMult200ResponseMetaSchema,
  values: type(GetTimeSeriesMult200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesMult200Response = typeof GetTimeSeriesMult200ResponseSchema.infer

export const GetMutualFundsFamily200ResponseSchema = type({
  result: type({ '[string]': 'string[]' }).describe('List of fund families by country'),
  status: type('string').describe('Response status'),
})

export type GetMutualFundsFamily200Response = typeof GetMutualFundsFamily200ResponseSchema.infer

export const GetMutualFundsList200ResponseResultSchema = type({
  count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total number of matching funds'),
  list: type(MutualFundsListResponseListItemSchema).array().describe('List of mutual funds'),
}).describe('Response result')

export type GetMutualFundsList200ResponseResult =
  typeof GetMutualFundsList200ResponseResultSchema.infer

export const GetMutualFundsList200ResponseSchema = type({
  'result?': GetMutualFundsList200ResponseResultSchema,
  status: type('string').describe('Response status'),
})

export type GetMutualFundsList200Response = typeof GetMutualFundsList200ResponseSchema.infer

export const GetMutualFundsType200ResponseSchema = type({
  result: type({ '[string]': 'string[]' }).describe('List of fund types by country'),
  status: type('string').describe('Response status'),
})

export type GetMutualFundsType200Response = typeof GetMutualFundsType200ResponseSchema.infer

export const GetMutualFundsWorld200ResponseMutualFundSummarySchema = type({
  'symbol?': type('string').describe('All available fund types segmented by country'),
  'name?': type('string').describe('Fund name'),
  'fund_family?': type('string').describe('Investment company that manages the fund'),
  'fund_type?': type('string').describe('Type of the fund'),
  'currency?': type('string').describe('Currency of fund price'),
  'share_class_inception_date?': type('string').describe(
    'The date from which the fund started operations and the returns are calculated',
  ),
  'ytd_return?': type('number').describe(
    'Percentage of profit of the fund since the first trading day of the current calendar year',
  ),
  'expense_ratio_net?': type('number').describe(
    "Percentage of mutual fund assets steered toward a fund's operating expenses and fund management fees",
  ),
  'yield?': type('number').describe(
    "Income returned to its investors through interest and dividends generated by the fund's investments",
  ),
  'nav?': type('number').describe('Net Asset Value: fund value minus liabilities'),
  'min_investment?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Investment minimum'),
  'turnover_rate?': type('number').describe(
    'Percentage rate at which mutual fund replaces its holdings on investment every year',
  ),
  'net_assets?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total assets of a fund minus its total liabilities'),
  'overview?': type('string').describe('Description of the fund'),
  'people?': type(GetMutualFundsWorld200ResponseMutualFundSummaryPeopleInnerSchema)
    .array()
    .describe('Information about the fund’s managers'),
}).describe('A brief summary of a mutual fund')

export type GetMutualFundsWorld200ResponseMutualFundSummary =
  typeof GetMutualFundsWorld200ResponseMutualFundSummarySchema.infer

export const GetMutualFundsWorld200ResponseMutualFundPerformanceSchema = type({
  'trailing_returns?': type(
    GetMutualFundsWorld200ResponseMutualFundPerformanceTrailingReturnsInnerSchema,
  )
    .array()
    .describe('Trailing returns of the fund'),
  'annual_total_returns?': type(
    GetMutualFundsWorld200ResponseMutualFundPerformanceAnnualTotalReturnsInnerSchema,
  )
    .array()
    .describe('Annual total returns of the fund'),
  'quarterly_total_returns?': type(
    GetMutualFundsWorld200ResponseMutualFundPerformanceQuarterlyTotalReturnsInnerSchema,
  )
    .array()
    .describe('Quarterly total returns of the fund'),
  'load_adjusted_return?': type(
    GetMutualFundsWorld200ResponseMutualFundPerformanceLoadAdjustedReturnInnerSchema,
  )
    .array()
    .describe('Load adjusted return of the fund'),
}).describe('Detailed performance of a mutual fund')

export type GetMutualFundsWorld200ResponseMutualFundPerformance =
  typeof GetMutualFundsWorld200ResponseMutualFundPerformanceSchema.infer

export const GetMutualFundsWorld200ResponseMutualFundRiskSchema = type({
  'volatility_measures?': type(
    GetMutualFundsWorld200ResponseMutualFundRiskVolatilityMeasuresInnerSchema,
  )
    .array()
    .describe('Volatility statistics of the fund'),
  'valuation_metrics?': GetMutualFundsWorld200ResponseMutualFundRiskValuationMetricsSchema,
}).describe('Risk metrics of a mutual fund')

export type GetMutualFundsWorld200ResponseMutualFundRisk =
  typeof GetMutualFundsWorld200ResponseMutualFundRiskSchema.infer

export const GetMutualFundsWorld200ResponseMutualFundRatingsSchema = type({
  'performance_rating?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Performance rating from 0 to 5'),
  'risk_rating?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Risk rating from 0 to 5'),
  'return_rating?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Return rating from 0 to 5'),
}).describe('Ratings of a mutual fund')

export type GetMutualFundsWorld200ResponseMutualFundRatings =
  typeof GetMutualFundsWorld200ResponseMutualFundRatingsSchema.infer

export const GetMutualFundsWorld200ResponseMutualFundCompositionSchema = type({
  'major_market_sectors?': type(
    GetMutualFundsWorld200ResponseMutualFundCompositionMajorMarketSectorsInnerSchema,
  )
    .array()
    .describe(
      'Breakdown of the fund’s portfolio by major industry sectors and their respective weights',
    ),
  'asset_allocation?': GetMutualFundsWorld200ResponseMutualFundCompositionAssetAllocationSchema,
  'top_holdings?': type(GetMutualFundsWorld200ResponseMutualFundCompositionTopHoldingsInnerSchema)
    .array()
    .describe(
      'Top holdings of the fund with their respective weights in the overall portfolio composition',
    ),
  'bond_breakdown?': GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownSchema,
}).describe('Composition of a mutual fund')

export type GetMutualFundsWorld200ResponseMutualFundComposition =
  typeof GetMutualFundsWorld200ResponseMutualFundCompositionSchema.infer

export const GetMutualFundsWorld200ResponseMutualFundPurchaseInfoSchema = type({
  'expenses?': GetMutualFundsWorld200ResponseMutualFundPurchaseInfoExpensesSchema,
  'minimums?': GetMutualFundsWorld200ResponseMutualFundPurchaseInfoMinimumsSchema,
  'pricing?': GetMutualFundsWorld200ResponseMutualFundPurchaseInfoPricingSchema,
  'brokerages?': type('string[]').describe('List of brokerages where mutual fund can be purchased'),
}).describe('Purchase information of a mutual fund')

export type GetMutualFundsWorld200ResponseMutualFundPurchaseInfo =
  typeof GetMutualFundsWorld200ResponseMutualFundPurchaseInfoSchema.infer

export const GetMutualFundsWorld200ResponseMutualFundSustainabilitySchema = type({
  'score?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Sustainability score: asset-weighted average of normalized company-level ESG Scores for the covered holdings in the portfolio from `0` to `100`',
    ),
  'corporate_esg_pillars?':
    GetMutualFundsWorld200ResponseMutualFundSustainabilityCorporateEsgPillarsSchema,
  'sustainable_investment?': type('boolean').describe(
    'Indication that the fund discloses in their prospectus that they employ socially responsible or ESG principles in their investment selection processes',
  ),
  'corporate_aum?': type('number').describe(
    'Percentage of AUM used to calculate sustainability score',
  ),
}).describe('Sustainability information of a mutual fund')

export type GetMutualFundsWorld200ResponseMutualFundSustainability =
  typeof GetMutualFundsWorld200ResponseMutualFundSustainabilitySchema.infer

export const GetMutualFundsWorld200ResponseMutualFundSchema = type({
  'summary?': GetMutualFundsWorld200ResponseMutualFundSummarySchema,
  'performance?': GetMutualFundsWorld200ResponseMutualFundPerformanceSchema,
  'risk?': GetMutualFundsWorld200ResponseMutualFundRiskSchema,
  'ratings?': GetMutualFundsWorld200ResponseMutualFundRatingsSchema,
  'composition?': GetMutualFundsWorld200ResponseMutualFundCompositionSchema,
  'purchase_info?': GetMutualFundsWorld200ResponseMutualFundPurchaseInfoSchema,
  'sustainability?': GetMutualFundsWorld200ResponseMutualFundSustainabilitySchema,
}).describe('Mutual fund information')

export type GetMutualFundsWorld200ResponseMutualFund =
  typeof GetMutualFundsWorld200ResponseMutualFundSchema.infer

export const GetMutualFundsWorld200ResponseSchema = type({
  mutual_fund: GetMutualFundsWorld200ResponseMutualFundSchema,
  status: type('string').describe('Status of the response'),
})

export type GetMutualFundsWorld200Response = typeof GetMutualFundsWorld200ResponseSchema.infer

export const GetMutualFundsWorldComposition200ResponseMutualFundSchema = type({
  'composition?': ResponseMutualFundWorldCompositionSchema,
}).describe('Mutual fund information')

export type GetMutualFundsWorldComposition200ResponseMutualFund =
  typeof GetMutualFundsWorldComposition200ResponseMutualFundSchema.infer

export const GetMutualFundsWorldComposition200ResponseSchema = type({
  mutual_fund: GetMutualFundsWorldComposition200ResponseMutualFundSchema,
  status: type('string').describe('Status of the response'),
})

export type GetMutualFundsWorldComposition200Response =
  typeof GetMutualFundsWorldComposition200ResponseSchema.infer

export const GetMutualFundsWorldPerformance200ResponseMutualFundSchema = type({
  'performance?': ResponseMutualFundWorldPerformanceSchema,
}).describe('Mutual fund information')

export type GetMutualFundsWorldPerformance200ResponseMutualFund =
  typeof GetMutualFundsWorldPerformance200ResponseMutualFundSchema.infer

export const GetMutualFundsWorldPerformance200ResponseSchema = type({
  mutual_fund: GetMutualFundsWorldPerformance200ResponseMutualFundSchema,
  status: type('string').describe('Status of the response'),
})

export type GetMutualFundsWorldPerformance200Response =
  typeof GetMutualFundsWorldPerformance200ResponseSchema.infer

export const GetMutualFundsWorldPurchaseInfo200ResponseMutualFundSchema = type({
  'purchase_info?': ResponseMutualFundWorldPurchaseInfoSchema,
}).describe('Mutual fund information')

export type GetMutualFundsWorldPurchaseInfo200ResponseMutualFund =
  typeof GetMutualFundsWorldPurchaseInfo200ResponseMutualFundSchema.infer

export const GetMutualFundsWorldPurchaseInfo200ResponseSchema = type({
  mutual_fund: GetMutualFundsWorldPurchaseInfo200ResponseMutualFundSchema,
  status: type('string').describe('Status of the response'),
})

export type GetMutualFundsWorldPurchaseInfo200Response =
  typeof GetMutualFundsWorldPurchaseInfo200ResponseSchema.infer

export const GetMutualFundsWorldRatings200ResponseMutualFundSchema = type({
  'ratings?': ResponseMutualFundWorldRatingsSchema,
}).describe('Mutual fund information')

export type GetMutualFundsWorldRatings200ResponseMutualFund =
  typeof GetMutualFundsWorldRatings200ResponseMutualFundSchema.infer

export const GetMutualFundsWorldRatings200ResponseSchema = type({
  mutual_fund: GetMutualFundsWorldRatings200ResponseMutualFundSchema,
  status: type('string').describe('Status of the response'),
})

export type GetMutualFundsWorldRatings200Response =
  typeof GetMutualFundsWorldRatings200ResponseSchema.infer

export const GetMutualFundsWorldRisk200ResponseMutualFundSchema = type({
  'risk?': ResponseMutualFundWorldRiskSchema,
}).describe('Mutual fund information')

export type GetMutualFundsWorldRisk200ResponseMutualFund =
  typeof GetMutualFundsWorldRisk200ResponseMutualFundSchema.infer

export const GetMutualFundsWorldRisk200ResponseSchema = type({
  mutual_fund: GetMutualFundsWorldRisk200ResponseMutualFundSchema,
  status: type('string').describe('Status of the response'),
})

export type GetMutualFundsWorldRisk200Response =
  typeof GetMutualFundsWorldRisk200ResponseSchema.infer

export const GetMutualFundsWorldSummary200ResponseMutualFundSchema = type({
  'summary?': ResponseMutualFundWorldSummarySchema,
}).describe('Mutual fund information')

export type GetMutualFundsWorldSummary200ResponseMutualFund =
  typeof GetMutualFundsWorldSummary200ResponseMutualFundSchema.infer

export const GetMutualFundsWorldSummary200ResponseSchema = type({
  mutual_fund: GetMutualFundsWorldSummary200ResponseMutualFundSchema,
  status: type('string').describe('Status of the response'),
})

export type GetMutualFundsWorldSummary200Response =
  typeof GetMutualFundsWorldSummary200ResponseSchema.infer

export const GetMutualFundsWorldSustainability200ResponseMutualFundSchema = type({
  'sustainability?': ResponseMutualFundWorldSustainabilitySchema,
}).describe('Mutual fund information')

export type GetMutualFundsWorldSustainability200ResponseMutualFund =
  typeof GetMutualFundsWorldSustainability200ResponseMutualFundSchema.infer

export const GetMutualFundsWorldSustainability200ResponseSchema = type({
  mutual_fund: GetMutualFundsWorldSustainability200ResponseMutualFundSchema,
  status: type('string').describe('Status of the response'),
})

export type GetMutualFundsWorldSustainability200Response =
  typeof GetMutualFundsWorldSustainability200ResponseSchema.infer

export const GetTimeSeriesNatr200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The time period used for calculation in the indicator'),
}).describe('Technical indicator information')

export type GetTimeSeriesNatr200ResponseMetaIndicator =
  typeof GetTimeSeriesNatr200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesNatr200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesNatr200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesNatr200ResponseMeta = typeof GetTimeSeriesNatr200ResponseMetaSchema.infer

export const GetTimeSeriesNatr200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  natr: type('string').describe('natr value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesNatr200ResponseValuesInner =
  typeof GetTimeSeriesNatr200ResponseValuesInnerSchema.infer

export const GetTimeSeriesNatr200ResponseSchema = type({
  meta: GetTimeSeriesNatr200ResponseMetaSchema,
  values: type(GetTimeSeriesNatr200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesNatr200Response = typeof GetTimeSeriesNatr200ResponseSchema.infer

export const GetTimeSeriesObv200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
}).describe('Technical indicator information')

export type GetTimeSeriesObv200ResponseMetaIndicator =
  typeof GetTimeSeriesObv200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesObv200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesObv200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesObv200ResponseMeta = typeof GetTimeSeriesObv200ResponseMetaSchema.infer

export const GetTimeSeriesObv200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  obv: type('string').describe('obv value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesObv200ResponseValuesInner =
  typeof GetTimeSeriesObv200ResponseValuesInnerSchema.infer

export const GetTimeSeriesObv200ResponseSchema = type({
  meta: GetTimeSeriesObv200ResponseMetaSchema,
  values: type(GetTimeSeriesObv200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesObv200Response = typeof GetTimeSeriesObv200ResponseSchema.infer

export const GetTimeSeriesPercentB200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The time period used for calculation in the indicator'),
  sd: type('number').describe('The standard deviation applied in the calculation'),
  ma_type: type('string').describe('The type of moving average used'),
}).describe('Technical indicator information')

export type GetTimeSeriesPercentB200ResponseMetaIndicator =
  typeof GetTimeSeriesPercentB200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesPercentB200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesPercentB200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesPercentB200ResponseMeta =
  typeof GetTimeSeriesPercentB200ResponseMetaSchema.infer

export const GetTimeSeriesPercentB200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  percent_b: type('string').describe('Percent_b value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesPercentB200ResponseValuesInner =
  typeof GetTimeSeriesPercentB200ResponseValuesInnerSchema.infer

export const GetTimeSeriesPercentB200ResponseSchema = type({
  meta: GetTimeSeriesPercentB200ResponseMetaSchema,
  values: type(GetTimeSeriesPercentB200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesPercentB200Response = typeof GetTimeSeriesPercentB200ResponseSchema.infer

export const GetTimeSeriesPivotPointsHL200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The time period used for calculation in the indicator'),
}).describe('Technical indicator information')

export type GetTimeSeriesPivotPointsHL200ResponseMetaIndicator =
  typeof GetTimeSeriesPivotPointsHL200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesPivotPointsHL200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesPivotPointsHL200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesPivotPointsHL200ResponseMeta =
  typeof GetTimeSeriesPivotPointsHL200ResponseMetaSchema.infer

export const GetTimeSeriesPivotPointsHL200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  pivot_point_h: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('`1` if it is a high pivot point, otherwise `0`'),
  pivot_point_l: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('`1` if it is a low pivot point, otherwise `0`'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesPivotPointsHL200ResponseValuesInner =
  typeof GetTimeSeriesPivotPointsHL200ResponseValuesInnerSchema.infer

export const GetTimeSeriesPivotPointsHL200ResponseSchema = type({
  meta: GetTimeSeriesPivotPointsHL200ResponseMetaSchema,
  values: type(GetTimeSeriesPivotPointsHL200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesPivotPointsHL200Response =
  typeof GetTimeSeriesPivotPointsHL200ResponseSchema.infer

export const GetTimeSeriesPlusDI200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The time period used for calculation in the indicator'),
}).describe('Technical indicator information')

export type GetTimeSeriesPlusDI200ResponseMetaIndicator =
  typeof GetTimeSeriesPlusDI200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesPlusDI200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesPlusDI200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesPlusDI200ResponseMeta =
  typeof GetTimeSeriesPlusDI200ResponseMetaSchema.infer

export const GetTimeSeriesPlusDI200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  plus_di: type('string').describe('plus_di value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesPlusDI200ResponseValuesInner =
  typeof GetTimeSeriesPlusDI200ResponseValuesInnerSchema.infer

export const GetTimeSeriesPlusDI200ResponseSchema = type({
  meta: GetTimeSeriesPlusDI200ResponseMetaSchema,
  values: type(GetTimeSeriesPlusDI200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesPlusDI200Response = typeof GetTimeSeriesPlusDI200ResponseSchema.infer

export const GetTimeSeriesPlusDM200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of periods to average over'),
}).describe('Technical indicator information')

export type GetTimeSeriesPlusDM200ResponseMetaIndicator =
  typeof GetTimeSeriesPlusDM200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesPlusDM200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesPlusDM200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesPlusDM200ResponseMeta =
  typeof GetTimeSeriesPlusDM200ResponseMetaSchema.infer

export const GetTimeSeriesPlusDM200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  plus_dm: type('string').describe('plus_dm value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesPlusDM200ResponseValuesInner =
  typeof GetTimeSeriesPlusDM200ResponseValuesInnerSchema.infer

export const GetTimeSeriesPlusDM200ResponseSchema = type({
  meta: GetTimeSeriesPlusDM200ResponseMetaSchema,
  values: type(GetTimeSeriesPlusDM200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesPlusDM200Response = typeof GetTimeSeriesPlusDM200ResponseSchema.infer

export const GetTimeSeriesPpo200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
  fast_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The shorter time period for calculation'),
  slow_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The longer time period for calculation'),
  ma_type: type('string').describe('The type of moving average used'),
}).describe('Technical indicator information')

export type GetTimeSeriesPpo200ResponseMetaIndicator =
  typeof GetTimeSeriesPpo200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesPpo200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesPpo200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesPpo200ResponseMeta = typeof GetTimeSeriesPpo200ResponseMetaSchema.infer

export const GetTimeSeriesPpo200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  ppo: type('string').describe('PPO value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesPpo200ResponseValuesInner =
  typeof GetTimeSeriesPpo200ResponseValuesInnerSchema.infer

export const GetTimeSeriesPpo200ResponseSchema = type({
  meta: GetTimeSeriesPpo200ResponseMetaSchema,
  values: type(GetTimeSeriesPpo200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesPpo200Response = typeof GetTimeSeriesPpo200ResponseSchema.infer

export const PressReleasesListParameters200ResponseSchema = type({
  press_releases: type(PressReleaseSchema).array().describe('List of press releases'),
  status: type('string').describe('Response status'),
  pagination: PressReleasePaginationSchema,
})

export type PressReleasesListParameters200Response =
  typeof PressReleasesListParameters200ResponseSchema.infer

export const GetPrice200ResponseSchema = type({
  price: type('string').describe('Real-time or the latest available price'),
})

export type GetPrice200Response = typeof GetPrice200ResponseSchema.infer

export const GetPriceTarget200ResponseMetaSchema = type({
  symbol: type('string').describe('Symbol ticker of the instrument'),
  name: type('string').describe('Name of the instrument'),
  currency: type('string').describe('Currency in which the instrument is traded'),
  exchange_timezone: type('string').describe('Timezone of the exchange'),
  exchange: type('string').describe('Exchange where the instrument is traded'),
  mic_code: type('string').describe('Market identifier code (MIC) under ISO 10383 standard'),
  type: type('string').describe('Type of the instrument'),
}).describe('Meta information about the security')

export type GetPriceTarget200ResponseMeta = typeof GetPriceTarget200ResponseMetaSchema.infer

export const GetPriceTarget200ResponsePriceTargetSchema = type({
  'high?': type('number').describe('Highest price target given by an analyst'),
  'median?': type('number').describe('Median price target given across analysts'),
  'low?': type('number').describe('Lowest price target given by an analyst'),
  'average?': type('number').describe('Average price target given across analysts'),
  'current?': type('number').describe('Current price from of a security'),
  currency: type('string').describe('Currency in which the price targets values are quoted'),
}).describe('Price target information')

export type GetPriceTarget200ResponsePriceTarget =
  typeof GetPriceTarget200ResponsePriceTargetSchema.infer

export const GetPriceTarget200ResponseSchema = type({
  meta: GetPriceTarget200ResponseMetaSchema,
  price_target: GetPriceTarget200ResponsePriceTargetSchema,
  status: type('string').describe('Response status'),
})

export type GetPriceTarget200Response = typeof GetPriceTarget200ResponseSchema.infer

export const GetProfile200ResponseSchema = type({
  symbol: type('string').describe('Ticker of the company'),
  name: type('string').describe('Name of the company'),
  exchange: type('string').describe('Exchange name where the company is listed'),
  mic_code: type('string').describe('Market Identifier Code (MIC) under ISO 10383 standard'),
  'sector?': type('string').describe('Sector at which the company operates'),
  'industry?': type('string').describe('Industry at which company operates'),
  'employees?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of employees in the company'),
  'website?': type('string').describe('Website of the company'),
  'description?': type('string').describe('Description of the company activities'),
  'type?': type('string').describe('Issue type of the stock'),
  'CEO?': type('string').describe('Name of the CEO of the company'),
  'address?': type('string').describe('Street address of the company if presented'),
  'address2?': type('string').describe('Secondary address of the company if presented'),
  'city?': type('string').describe('City of the company if presented'),
  'zip?': type('string').describe('ZIP code of the company if presented'),
  'state?': type('string').describe('State of the company if presented'),
  'country?': type('string').describe('Country of the company if presented'),
  'phone?': type('string').describe('Phone number of the company if presented'),
})

export type GetProfile200Response = typeof GetProfile200ResponseSchema.infer

export const GetQuote200ResponseFiftyTwoWeekSchema = type({
  'low?': type('string').describe('52-week low price'),
  'high?': type('string').describe('52-week high price'),
  'low_change?': type('string').describe('Current price - 52-week low'),
  'high_change?': type('string').describe('Current price - 52-week high'),
  'low_change_percent?': type('string').describe('Percentage change from 52-week low'),
  'high_change_percent?': type('string').describe('Percentage change from 52-week high'),
  'range?': type('string').describe('Range between 52-week low and high'),
}).describe('Collection of 52-week metrics')

export type GetQuote200ResponseFiftyTwoWeek = typeof GetQuote200ResponseFiftyTwoWeekSchema.infer

export const GetQuote200ResponseSchema = type({
  symbol: type('string').describe('Symbol passed'),
  name: type('string').describe('Name of the instrument'),
  'exchange?': type('string').describe('Exchange where instrument is traded'),
  'mic_code?': type('string').describe(
    'Market identifier code (MIC) under ISO 10383 standard. Available for stocks, ETFs, mutual funds, bonds',
  ),
  'currency?': type('string').describe(
    'Currency in which the equity is denominated. Available for stocks, ETFs, mutual funds, bonds',
  ),
  datetime: type('string').describe(
    'Datetime in defined timezone referring to when the bar with specified interval was opened',
  ),
  timestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp representing the opening candle of the specified interval'),
  'last_quote_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of last minute candle'),
  open: type('string').describe('Price at the opening of current bar'),
  high: type('string').describe('Highest price which occurred during the current bar'),
  low: type('string').describe('Lowest price which occurred during the current bar'),
  close: type('string').describe('Close price at the end of the bar'),
  'volume?': type('string').describe(
    'Trading volume during the bar. Available not for all instrument types',
  ),
  previous_close: type('string').describe('Close price at the end of the previous bar'),
  change: type('string').describe('Close - previous_close'),
  percent_change: type('string').describe('(Close - previous_close) / previous_close * 100'),
  'average_volume?': type('string').describe(
    'Average volume of the specified period. Available not for all instrument types',
  ),
  'rolling_1d_change?': type('string').describe(
    'Percent change in price between the current and the backward one, where period is 1 day. Available for crypto',
  ),
  'rolling_7d_change?': type('string').describe(
    'Percent change in price between the current and the backward one, where period is 7 days. Available for crypto',
  ),
  'rolling_change?': type('string').describe(
    'Percent change in price between the current and the backward one, where period specified in request param rolling_period. Available for crypto',
  ),
  is_market_open: type('boolean').describe('True if market is open; false if closed'),
  fifty_two_week: GetQuote200ResponseFiftyTwoWeekSchema,
  'extended_change?': type('string').describe(
    'Diff between the regular close price and the latest extended price. Displayed only if prepost is true',
  ),
  'extended_percent_change?': type('string').describe(
    'Percent change in price between the regular close price and the latest extended price. Displayed only if prepost is true',
  ),
  'extended_price?': type('string').describe(
    'Latest extended price. Displayed only if prepost is true',
  ),
  'extended_timestamp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of the last extended price. Displayed only if prepost is true'),
})

export type GetQuote200Response = typeof GetQuote200ResponseSchema.infer

export const GetRecommendations200ResponseMetaSchema = type({
  symbol: type('string').describe('Symbol ticker of the instrument'),
  name: type('string').describe('Name of the instrument'),
  currency: type('string').describe('Currency in which the instrument is traded'),
  exchange_timezone: type('string').describe('Timezone of the exchange'),
  exchange: type('string').describe('Exchange where the instrument is traded'),
  mic_code: type('string').describe('Market identifier code (MIC) under ISO 10383 standard'),
  type: type('string').describe('Type of the instrument'),
}).describe('Metadata about the symbol')

export type GetRecommendations200ResponseMeta = typeof GetRecommendations200ResponseMetaSchema.infer

export const GetRecommendations200ResponseTrendsCurrentMonthSchema = type({
  'strong_buy?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of analysts that give a strong buy recommendation'),
  'buy?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of analysts that give a buy recommendation'),
  'hold?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of analysts that give a hold recommendation'),
  'sell?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of analysts that give a sell recommendation'),
  'strong_sell?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of analysts that give a strong sell recommendation'),
}).describe('Current month recommendations')

export type GetRecommendations200ResponseTrendsCurrentMonth =
  typeof GetRecommendations200ResponseTrendsCurrentMonthSchema.infer

export const GetRecommendations200ResponseTrendsPreviousMonthSchema = type({
  'strong_buy?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of analysts that give a strong buy recommendation'),
  'buy?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of analysts that give a buy recommendation'),
  'hold?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of analysts that give a hold recommendation'),
  'sell?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of analysts that give a sell recommendation'),
  'strong_sell?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of analysts that give a strong sell recommendation'),
}).describe('Previous month recommendations')

export type GetRecommendations200ResponseTrendsPreviousMonth =
  typeof GetRecommendations200ResponseTrendsPreviousMonthSchema.infer

export const GetRecommendations200ResponseTrends2MonthsAgoSchema = type({
  'strong_buy?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of analysts that give a strong buy recommendation'),
  'buy?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of analysts that give a buy recommendation'),
  'hold?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of analysts that give a hold recommendation'),
  'sell?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of analysts that give a sell recommendation'),
  'strong_sell?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of analysts that give a strong sell recommendation'),
}).describe('Two months ago recommendations')

export type GetRecommendations200ResponseTrends2MonthsAgo =
  typeof GetRecommendations200ResponseTrends2MonthsAgoSchema.infer

export const GetRecommendations200ResponseTrends3MonthsAgoSchema = type({
  'strong_buy?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of analysts that give a strong buy recommendation'),
  'buy?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of analysts that give a buy recommendation'),
  'hold?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of analysts that give a hold recommendation'),
  'sell?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of analysts that give a sell recommendation'),
  'strong_sell?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of analysts that give a strong sell recommendation'),
}).describe('Three months ago recommendations')

export type GetRecommendations200ResponseTrends3MonthsAgo =
  typeof GetRecommendations200ResponseTrends3MonthsAgoSchema.infer

export const GetRecommendations200ResponseTrendsSchema = type({
  'current_month?': GetRecommendations200ResponseTrendsCurrentMonthSchema,
  'previous_month?': GetRecommendations200ResponseTrendsPreviousMonthSchema,
  '2_months_ago?': GetRecommendations200ResponseTrends2MonthsAgoSchema,
  '3_months_ago?': GetRecommendations200ResponseTrends3MonthsAgoSchema,
}).describe('Analyst recommendations trends')

export type GetRecommendations200ResponseTrends =
  typeof GetRecommendations200ResponseTrendsSchema.infer

export const GetRecommendations200ResponseSchema = type({
  meta: GetRecommendations200ResponseMetaSchema,
  trends: GetRecommendations200ResponseTrendsSchema,
  'rating?': type('number').describe(
    "Rating from 0 to 10 represents overall analysts' recommendation. 0 to 2 - strong sell, 2 to 4 - sell, 4 to 6 - hold, 6 to 8 - buy, 8 to 10 - strong buy.",
  ),
  status: type('string').describe('Response status'),
})

export type GetRecommendations200Response = typeof GetRecommendations200ResponseSchema.infer

export const GetRevenueEstimate200ResponseRevenueEstimateInnerSchema = type({
  'date?': type('string').describe('Date of the estimate'),
  'period?': type('string').describe(
    'Period of estimation, can be `current_quarter`, `next_quarter`, `current_year`, or `next_year`',
  ),
  'number_of_analysts?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of analysts that made the estimation'),
  'avg_estimate?': type('number').describe('Average estimation across analysts'),
  'low_estimate?': type('number').describe('Lowest estimation given by an analyst'),
  'high_estimate?': type('number').describe('Highest estimation given by an analyst'),
  'year_ago_sales?': type('number').describe(
    'Total revenue received a year ago relative to period',
  ),
  'sales_growth?': type('number').describe(
    'Estimated sales growth of the period in relation to year-ago sales in prc (%)',
  ),
})

export type GetRevenueEstimate200ResponseRevenueEstimateInner =
  typeof GetRevenueEstimate200ResponseRevenueEstimateInnerSchema.infer

export const GetRevenueEstimate200ResponseSchema = type({
  meta: GetEarningsEstimate200ResponseMetaSchema,
  revenue_estimate: type(GetRevenueEstimate200ResponseRevenueEstimateInnerSchema)
    .array()
    .describe('Revenue estimate data'),
  status: type('string').describe('Status of the response'),
})

export type GetRevenueEstimate200Response = typeof GetRevenueEstimate200ResponseSchema.infer

export const GetTimeSeriesRoc200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The time period used for calculation'),
}).describe('Technical indicator information')

export type GetTimeSeriesRoc200ResponseMetaIndicator =
  typeof GetTimeSeriesRoc200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesRoc200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesRoc200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesRoc200ResponseMeta = typeof GetTimeSeriesRoc200ResponseMetaSchema.infer

export const GetTimeSeriesRoc200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  roc: type('string').describe('roc value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesRoc200ResponseValuesInner =
  typeof GetTimeSeriesRoc200ResponseValuesInnerSchema.infer

export const GetTimeSeriesRoc200ResponseSchema = type({
  meta: GetTimeSeriesRoc200ResponseMetaSchema,
  values: type(GetTimeSeriesRoc200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesRoc200Response = typeof GetTimeSeriesRoc200ResponseSchema.infer

export const GetTimeSeriesRocp200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of periods to average over'),
}).describe('Technical indicator information')

export type GetTimeSeriesRocp200ResponseMetaIndicator =
  typeof GetTimeSeriesRocp200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesRocp200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesRocp200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesRocp200ResponseMeta = typeof GetTimeSeriesRocp200ResponseMetaSchema.infer

export const GetTimeSeriesRocp200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  rocp: type('string').describe('ROCP value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesRocp200ResponseValuesInner =
  typeof GetTimeSeriesRocp200ResponseValuesInnerSchema.infer

export const GetTimeSeriesRocp200ResponseSchema = type({
  meta: GetTimeSeriesRocp200ResponseMetaSchema,
  values: type(GetTimeSeriesRocp200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesRocp200Response = typeof GetTimeSeriesRocp200ResponseSchema.infer

export const GetTimeSeriesRocr200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of periods to average over'),
}).describe('Technical indicator information')

export type GetTimeSeriesRocr200ResponseMetaIndicator =
  typeof GetTimeSeriesRocr200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesRocr200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesRocr200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesRocr200ResponseMeta = typeof GetTimeSeriesRocr200ResponseMetaSchema.infer

export const GetTimeSeriesRocr200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  rocr: type('string').describe('ROCR value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesRocr200ResponseValuesInner =
  typeof GetTimeSeriesRocr200ResponseValuesInnerSchema.infer

export const GetTimeSeriesRocr200ResponseSchema = type({
  meta: GetTimeSeriesRocr200ResponseMetaSchema,
  values: type(GetTimeSeriesRocr200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesRocr200Response = typeof GetTimeSeriesRocr200ResponseSchema.infer

export const GetTimeSeriesRocr100200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The time period used for calculation in the indicator'),
}).describe('Technical indicator information')

export type GetTimeSeriesRocr100200ResponseMetaIndicator =
  typeof GetTimeSeriesRocr100200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesRocr100200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesRocr100200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesRocr100200ResponseMeta =
  typeof GetTimeSeriesRocr100200ResponseMetaSchema.infer

export const GetTimeSeriesRocr100200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  rocr100: type('string').describe('rocr100 value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesRocr100200ResponseValuesInner =
  typeof GetTimeSeriesRocr100200ResponseValuesInnerSchema.infer

export const GetTimeSeriesRocr100200ResponseSchema = type({
  meta: GetTimeSeriesRocr100200ResponseMetaSchema,
  values: type(GetTimeSeriesRocr100200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesRocr100200Response = typeof GetTimeSeriesRocr100200ResponseSchema.infer

export const GetTimeSeriesRsi200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The time period used for calculation in the indicator'),
}).describe('Technical indicator information')

export type GetTimeSeriesRsi200ResponseMetaIndicator =
  typeof GetTimeSeriesRsi200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesRsi200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesRsi200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesRsi200ResponseMeta = typeof GetTimeSeriesRsi200ResponseMetaSchema.infer

export const GetTimeSeriesRsi200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  rsi: type('string').describe('RSI value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesRsi200ResponseValuesInner =
  typeof GetTimeSeriesRsi200ResponseValuesInnerSchema.infer

export const GetTimeSeriesRsi200ResponseSchema = type({
  meta: GetTimeSeriesRsi200ResponseMetaSchema,
  values: type(GetTimeSeriesRsi200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesRsi200Response = typeof GetTimeSeriesRsi200ResponseSchema.infer

export const GetTimeSeriesRvol200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The time period used for calculation in the indicator'),
}).describe('Technical indicator information')

export type GetTimeSeriesRvol200ResponseMetaIndicator =
  typeof GetTimeSeriesRvol200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesRvol200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesRvol200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesRvol200ResponseMeta = typeof GetTimeSeriesRvol200ResponseMetaSchema.infer

export const GetTimeSeriesRvol200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  rvol: type('string').describe('RVOL value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesRvol200ResponseValuesInner =
  typeof GetTimeSeriesRvol200ResponseValuesInnerSchema.infer

export const GetTimeSeriesRvol200ResponseSchema = type({
  meta: GetTimeSeriesRvol200ResponseMetaSchema,
  values: type(GetTimeSeriesRvol200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesRvol200Response = typeof GetTimeSeriesRvol200ResponseSchema.infer

export const GetSourceSanctionedEntities200ResponseSchema = type({
  sanctions: type(ResponseSanctionedEntitiySchema).array().describe('List of sanctioned entities'),
  count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total number of sanctioned entities'),
  status: type('string').describe('Response status'),
})

export type GetSourceSanctionedEntities200Response =
  typeof GetSourceSanctionedEntities200ResponseSchema.infer

export const GetTimeSeriesSar200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  acceleration: type('number').describe(
    'The acceleration factor used in the indicator calculation',
  ),
  maximum: type('number').describe('The maximum value considered for the indicator calculation'),
}).describe('Technical indicator information')

export type GetTimeSeriesSar200ResponseMetaIndicator =
  typeof GetTimeSeriesSar200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesSar200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesSar200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesSar200ResponseMeta = typeof GetTimeSeriesSar200ResponseMetaSchema.infer

export const GetTimeSeriesSar200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  sar: type('string').describe('SAR value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesSar200ResponseValuesInner =
  typeof GetTimeSeriesSar200ResponseValuesInnerSchema.infer

export const GetTimeSeriesSar200ResponseSchema = type({
  meta: GetTimeSeriesSar200ResponseMetaSchema,
  values: type(GetTimeSeriesSar200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesSar200Response = typeof GetTimeSeriesSar200ResponseSchema.infer

export const GetTimeSeriesSarExt200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  start_value: type('number').describe('The initial value for the indicator calculation'),
  offset_on_reverse: type('number').describe(
    "The adjustment applied when the indicator's direction changes",
  ),
  acceleration_limit_long: type('number').describe(
    'The maximum acceleration value for long positions',
  ),
  acceleration_long: type('number').describe('The acceleration value for long positions'),
  acceleration_max_long: type('number').describe(
    'The highest allowed acceleration for long positions',
  ),
  acceleration_limit_short: type('number').describe(
    'The maximum acceleration value for short positions',
  ),
  acceleration_short: type('number').describe('The acceleration value for short positions'),
  acceleration_max_short: type('number').describe(
    'The highest allowed acceleration for short positions',
  ),
}).describe('Technical indicator information')

export type GetTimeSeriesSarExt200ResponseMetaIndicator =
  typeof GetTimeSeriesSarExt200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesSarExt200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesSarExt200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesSarExt200ResponseMeta =
  typeof GetTimeSeriesSarExt200ResponseMetaSchema.infer

export const GetTimeSeriesSarExt200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  sarext: type('string').describe('SAREXT value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesSarExt200ResponseValuesInner =
  typeof GetTimeSeriesSarExt200ResponseValuesInnerSchema.infer

export const GetTimeSeriesSarExt200ResponseSchema = type({
  meta: GetTimeSeriesSarExt200ResponseMetaSchema,
  values: type(GetTimeSeriesSarExt200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesSarExt200Response = typeof GetTimeSeriesSarExt200ResponseSchema.infer

export const GetTimeSeriesSma200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The time period used for calculation in the indicator'),
}).describe('Technical indicator information')

export type GetTimeSeriesSma200ResponseMetaIndicator =
  typeof GetTimeSeriesSma200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesSma200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesSma200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesSma200ResponseMeta = typeof GetTimeSeriesSma200ResponseMetaSchema.infer

export const GetTimeSeriesSma200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  sma: type('string').describe('SMA value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesSma200ResponseValuesInner =
  typeof GetTimeSeriesSma200ResponseValuesInnerSchema.infer

export const GetTimeSeriesSma200ResponseSchema = type({
  meta: GetTimeSeriesSma200ResponseMetaSchema,
  values: type(GetTimeSeriesSma200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesSma200Response = typeof GetTimeSeriesSma200ResponseSchema.infer

export const GetSplits200ResponseMetaSchema = type({
  symbol: type('string').describe('Ticker symbol of instrument'),
  name: type('string').describe('Name of the instrument'),
  currency: type('string').describe('Currency in which the instrument is denominated'),
  exchange: type('string').describe('Exchange where instrument is traded'),
  mic_code: type('string').describe('Market identifier code (MIC) under ISO 10383 standard'),
  exchange_timezone: type('string').describe('Timezone of the exchange'),
}).describe('Metadata about the instrument')

export type GetSplits200ResponseMeta = typeof GetSplits200ResponseMetaSchema.infer

export const GetSplits200ResponseSplitsInnerSchema = type({
  date: type('string').describe('Stands for the split date'),
  description: type('string').describe('Specification of the split event'),
  ratio: type('number').describe(
    "The ratio by which the number of a company's outstanding shares of stock are increased following a stock split. For example, a `4-for-1 split` results in four times as many outstanding shares, with each share selling at one forth of its pre-split price",
  ),
  from_factor: type('number').describe('From factor of the split'),
  to_factor: type('number').describe('To factor of the split'),
})

export type GetSplits200ResponseSplitsInner = typeof GetSplits200ResponseSplitsInnerSchema.infer

export const GetSplits200ResponseSchema = type({
  meta: GetSplits200ResponseMetaSchema,
  splits: type(GetSplits200ResponseSplitsInnerSchema).array().describe('List of stock splits'),
})

export type GetSplits200Response = typeof GetSplits200ResponseSchema.infer

export const GetTimeSeriesSqrt200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
}).describe('Technical indicator information')

export type GetTimeSeriesSqrt200ResponseMetaIndicator =
  typeof GetTimeSeriesSqrt200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesSqrt200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesSqrt200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesSqrt200ResponseMeta = typeof GetTimeSeriesSqrt200ResponseMetaSchema.infer

export const GetTimeSeriesSqrt200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  sqrt: type('string').describe('SQRT value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesSqrt200ResponseValuesInner =
  typeof GetTimeSeriesSqrt200ResponseValuesInnerSchema.infer

export const GetTimeSeriesSqrt200ResponseSchema = type({
  meta: GetTimeSeriesSqrt200ResponseMetaSchema,
  values: type(GetTimeSeriesSqrt200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesSqrt200Response = typeof GetTimeSeriesSqrt200ResponseSchema.infer

export const GetStatistics200ResponseMetaSchema = type({
  symbol: type('string').describe('Symbol ticker of instrument'),
  name: type('string').describe('Name of the company'),
  currency: type('string').describe('Currency of the instrument'),
  exchange: type('string').describe('Exchange where instrument is traded'),
  mic_code: type('string').describe('Market identifier code (MIC) under ISO 10383 standard'),
  exchange_timezone: type('string').describe('Timezone of the exchange'),
}).describe('Json object with request general information')

export type GetStatistics200ResponseMeta = typeof GetStatistics200ResponseMetaSchema.infer

export const GetStatistics200ResponseStatisticsValuationsMetricsSchema = type({
  'market_capitalization?': type('number').describe(
    "Refers to the market value of the company's outstanding shares",
  ),
  'enterprise_value?': type('number').describe(
    'Refers to enterprise value (EV) of the company, often used as a more comprehensive alternative to market capitalization',
  ),
  'trailing_pe?': type('number').describe(
    'Refers to the trailing price-to-earnings (P/E). It is calculated by taking the current stock price and dividing it by the trailing earnings per share (EPS) for the past 12 months',
  ),
  'forward_pe?': type('number').describe(
    'Refers to the forward price-to-earnings ratio. It is calculated by dividing the current share price by the estimated future earnings per share',
  ),
  'peg_ratio?': type('number').describe(
    'The price/earnings to growth (PEG) ratio is a price-to-earnings ratio divided by the growth rate of the earnings',
  ),
  'price_to_sales_ttm?': type('number').describe(
    'The price-to-sales (P/S) ratio is a valuation ratio that compares the market capitalization to its revenues over the last 12 months',
  ),
  'price_to_book_mrq?': type('number').describe(
    'The price-to-book (P/B) ratio is equal to the current share price divided by the book value of all shares (BVPS) over the last quarter',
  ),
  'enterprise_to_revenue?': type('number').describe(
    'The enterprise value-to-revenue multiple (EV/R) is a measure that compares enterprise value to revenue',
  ),
  'enterprise_to_ebitda?': type('number').describe(
    'The enterprise value-to-ebitda multiple (EV/EBITDA) is a measure that compares enterprise value to EBITDA',
  ),
}).describe('Valuation metrics of the company')

export type GetStatistics200ResponseStatisticsValuationsMetrics =
  typeof GetStatistics200ResponseStatisticsValuationsMetricsSchema.infer

export const GetStatistics200ResponseStatisticsFinancialsIncomeStatementSchema = type({
  'revenue_ttm?': type('number').describe('Refers to total revenue over the last 12 months'),
  'revenue_per_share_ttm?': type('number').describe(
    'Refers to revenue per share over the last 12 months',
  ),
  'quarterly_revenue_growth?': type('number').describe(
    'Refers to quarterly revenue growth year over year',
  ),
  'gross_profit_ttm?': type('number').describe('Refers to gross profit over the last 12 months'),
  'ebitda?': type('number').describe(
    'Refers to EBITDA (earnings before interest, taxes, depreciation, and amortization) measure; EBITDA is not calculated for banks',
  ),
  'net_income_to_common_ttm?': type('number').describe(
    'Refers to net income applicable to common shares over the last 12 months',
  ),
  'diluted_eps_ttm?': type('number').describe(
    'Refers to diluted EPS measure over the last 12 months',
  ),
  'quarterly_earnings_growth_yoy?': type('number').describe(
    'Refers to quarterly earnings growth year over year',
  ),
}).describe('Income statement information')

export type GetStatistics200ResponseStatisticsFinancialsIncomeStatement =
  typeof GetStatistics200ResponseStatisticsFinancialsIncomeStatementSchema.infer

export const GetStatistics200ResponseStatisticsFinancialsBalanceSheetSchema = type({
  'total_cash_mrq?': type('number').describe(
    'Refers to total cash measure for the most recent quarter',
  ),
  'total_cash_per_share_mrq?': type('number').describe(
    'Refers to total cash per share measure for the most recent quarter',
  ),
  'total_debt_mrq?': type('number').describe(
    'Refers to total debt measure for the most recent quarter',
  ),
  'total_debt_to_equity_mrq?': type('number').describe(
    'Refers to total debt to equity measure for the most recent quarter',
  ),
  'current_ratio_mrq?': type('number').describe(
    'Refers to current ratio (total assets / total liabilities) ratio for the most recent quarter',
  ),
  'book_value_per_share_mrq?': type('number').describe(
    'Refers to book value per share (BVPS) ratio for the most recent quarter',
  ),
}).describe('Balance sheet information')

export type GetStatistics200ResponseStatisticsFinancialsBalanceSheet =
  typeof GetStatistics200ResponseStatisticsFinancialsBalanceSheetSchema.infer

export const GetStatistics200ResponseStatisticsFinancialsCashFlowSchema = type({
  'operating_cash_flow_ttm?': type('number').describe(
    'Refers to operating cash flow measure over the last 12 months',
  ),
  'levered_free_cash_flow_ttm?': type('number').describe(
    'Refers to levered free cash flow measure over the last 12 months',
  ),
}).describe('Cash flow information')

export type GetStatistics200ResponseStatisticsFinancialsCashFlow =
  typeof GetStatistics200ResponseStatisticsFinancialsCashFlowSchema.infer

export const GetStatistics200ResponseStatisticsFinancialsSchema = type({
  'fiscal_year_ends?': type('string').describe(
    'Refers to the completion of the last 12-month accounting period',
  ),
  'most_recent_quarter?': type('string').describe(
    'The most recent quarter (MRQ) refers to the fiscal quarter that most recently ended',
  ),
  'gross_margin?': type('number').describe(
    "The portion of a company's revenue left over after direct costs are subtracted",
  ),
  'profit_margin?': type('number').describe(
    'Refers to gross profit margin. Calculated by dividing net income by sales revenue',
  ),
  'operating_margin?': type('number').describe(
    'Operating margin is calculated by dividing operating income by net sales',
  ),
  'return_on_assets_ttm?': type('number').describe(
    'Return on assets (ROA) is calculated by dividing net income by total assets',
  ),
  'return_on_equity_ttm?': type('number').describe(
    "Return on equity (ROE) is calculated by dividing net income by average shareholders' equity",
  ),
  'income_statement?': GetStatistics200ResponseStatisticsFinancialsIncomeStatementSchema,
  'balance_sheet?': GetStatistics200ResponseStatisticsFinancialsBalanceSheetSchema,
  'cash_flow?': GetStatistics200ResponseStatisticsFinancialsCashFlowSchema,
}).describe('Financial information of the company')

export type GetStatistics200ResponseStatisticsFinancials =
  typeof GetStatistics200ResponseStatisticsFinancialsSchema.infer

export const GetStatistics200ResponseStatisticsStockStatisticsSchema = type({
  'shares_outstanding?': type('number').describe(
    'Refers for the shares outstanding currently held by all its shareholders',
  ),
  'float_shares?': type('number').describe(
    'Refers to floating stock is the number of public shares a company has available for trading on the open market',
  ),
  'avg_10_volume?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Refers to the average 10 days volume'),
  'avg_90_volume?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Refers to the average 90 days volume'),
  'shares_short?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Refers to the number of shares that have been shorted'),
  'short_ratio?': type('number').describe('Refers to short ratio measure'),
  'short_percent_of_shares_outstanding?': type('number').describe(
    'Refers to the number of shorted shares divided by the number of shares outstanding',
  ),
  'percent_held_by_insiders?': type('number').describe(
    'Refers to the percentage of shares held by the company insiders',
  ),
  'percent_held_by_institutions?': type('number').describe(
    'Refers to the percentage of shares held by the institutions',
  ),
}).describe('Stock statistics of the company')

export type GetStatistics200ResponseStatisticsStockStatistics =
  typeof GetStatistics200ResponseStatisticsStockStatisticsSchema.infer

export const GetStatistics200ResponseStatisticsStockPriceSummarySchema = type({
  'fifty_two_week_low?': type('number').describe(
    'Refers to the lowest price at which stock traded during a year',
  ),
  'fifty_two_week_high?': type('number').describe(
    'Refers to the highest price at which stock traded during a year',
  ),
  'fifty_two_week_change?': type('number').describe(
    'Refers to the change between lowest and highest prices during a year',
  ),
  'beta?': type('number').describe(
    'Refers to beta measure relative to the primary benchmark (index) of the country',
  ),
  'day_50_ma?': type('number').describe('Refers to the 50-day simple moving average'),
  'day_200_ma?': type('number').describe('Refers to the 200-day simple moving average'),
}).describe('Stock price summary of the company')

export type GetStatistics200ResponseStatisticsStockPriceSummary =
  typeof GetStatistics200ResponseStatisticsStockPriceSummarySchema.infer

export const GetStatistics200ResponseStatisticsDividendsAndSplitsSchema = type({
  'forward_annual_dividend_rate?': type('number').describe(
    'Refers to the forward dividend yield estimation in the currency of instrument',
  ),
  'forward_annual_dividend_yield?': type('number').describe(
    'Refers to the forward dividend yield percentage relative to stock price',
  ),
  'trailing_annual_dividend_rate?': type('number').describe(
    'Refers to the trailing dividend yield rate in the currency of instrument over the last 12 months',
  ),
  'trailing_annual_dividend_yield?': type('number').describe(
    'Refers to the trailing dividend yield percentage relative to stock price',
  ),
  '5_year_average_dividend_yield?': type('number').describe(
    'Refers to the average 5 years dividend yield',
  ),
  'payout_ratio?': type('number').describe(
    'Refers to payout ratio, showing the proportion of earnings a company pays its shareholders in the form of dividends',
  ),
  'dividend_frequency?': type('string').describe(
    'Refers to how often a stock or fund pays dividends',
  ),
  'dividend_date?': type('string').describe('Refers to the last dividend payout date'),
  'ex_dividend_date?': type('string').describe('Refers to the last ex-dividend payout date'),
  'last_split_factor?': type('string').describe('Specification of the last split event'),
  'last_split_date?': type('string').describe('Refers for the last split date'),
}).describe('Dividends and splits information of the company')

export type GetStatistics200ResponseStatisticsDividendsAndSplits =
  typeof GetStatistics200ResponseStatisticsDividendsAndSplitsSchema.infer

export const GetStatistics200ResponseStatisticsSchema = type({
  'valuations_metrics?': GetStatistics200ResponseStatisticsValuationsMetricsSchema,
  'financials?': GetStatistics200ResponseStatisticsFinancialsSchema,
  'stock_statistics?': GetStatistics200ResponseStatisticsStockStatisticsSchema,
  'stock_price_summary?': GetStatistics200ResponseStatisticsStockPriceSummarySchema,
  'dividends_and_splits?': GetStatistics200ResponseStatisticsDividendsAndSplitsSchema,
}).describe('Statistics of the company')

export type GetStatistics200ResponseStatistics =
  typeof GetStatistics200ResponseStatisticsSchema.infer

export const GetStatistics200ResponseSchema = type({
  meta: GetStatistics200ResponseMetaSchema,
  statistics: GetStatistics200ResponseStatisticsSchema,
})

export type GetStatistics200Response = typeof GetStatistics200ResponseSchema.infer

export const GetTimeSeriesStdDev200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The time period used for calculation in the indicator'),
  sd: type('number').describe('The standard deviation applied in the calculation'),
}).describe('Technical indicator information')

export type GetTimeSeriesStdDev200ResponseMetaIndicator =
  typeof GetTimeSeriesStdDev200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesStdDev200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesStdDev200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesStdDev200ResponseMeta =
  typeof GetTimeSeriesStdDev200ResponseMetaSchema.infer

export const GetTimeSeriesStdDev200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  stddev: type('string').describe('Standard Deviation value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesStdDev200ResponseValuesInner =
  typeof GetTimeSeriesStdDev200ResponseValuesInnerSchema.infer

export const GetTimeSeriesStdDev200ResponseSchema = type({
  meta: GetTimeSeriesStdDev200ResponseMetaSchema,
  values: type(GetTimeSeriesStdDev200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesStdDev200Response = typeof GetTimeSeriesStdDev200ResponseSchema.infer

export const GetTimeSeriesStoch200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  fast_k_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The time period for the fast %K line in the Stochastic Oscillator'),
  slow_k_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The time period for the slow %K line in the Stochastic Oscillator'),
  slow_d_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The time period for the slow %D line in the Stochastic Oscillator'),
  slow_kma_type: type('string').describe('The type of slow %K Moving Average used'),
  slow_dma_type: type('string').describe('The type of slow Displaced Moving Average used'),
}).describe('Technical indicator information')

export type GetTimeSeriesStoch200ResponseMetaIndicator =
  typeof GetTimeSeriesStoch200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesStoch200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesStoch200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesStoch200ResponseMeta = typeof GetTimeSeriesStoch200ResponseMetaSchema.infer

export const GetTimeSeriesStoch200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  slow_k: type('string').describe('slow_k value'),
  slow_d: type('string').describe('slow_d value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesStoch200ResponseValuesInner =
  typeof GetTimeSeriesStoch200ResponseValuesInnerSchema.infer

export const GetTimeSeriesStoch200ResponseSchema = type({
  meta: GetTimeSeriesStoch200ResponseMetaSchema,
  values: type(GetTimeSeriesStoch200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesStoch200Response = typeof GetTimeSeriesStoch200ResponseSchema.infer

export const GetTimeSeriesStochF200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  fast_k_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The fast_k period used for calculation in the indicator'),
  fast_d_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The fast_d period used for calculation in the indicator'),
  fast_dma_type: type('string').describe('The type of fast Displaced Moving Average used'),
}).describe('Technical indicator information')

export type GetTimeSeriesStochF200ResponseMetaIndicator =
  typeof GetTimeSeriesStochF200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesStochF200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesStochF200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesStochF200ResponseMeta =
  typeof GetTimeSeriesStochF200ResponseMetaSchema.infer

export const GetTimeSeriesStochF200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  fast_k: type('string').describe('fast_k value'),
  fast_d: type('string').describe('fast_d value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesStochF200ResponseValuesInner =
  typeof GetTimeSeriesStochF200ResponseValuesInnerSchema.infer

export const GetTimeSeriesStochF200ResponseSchema = type({
  meta: GetTimeSeriesStochF200ResponseMetaSchema,
  values: type(GetTimeSeriesStochF200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesStochF200Response = typeof GetTimeSeriesStochF200ResponseSchema.infer

export const GetTimeSeriesStochRsi200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
  rsi_length: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Length of period for calculating the RSI component'),
  stoch_length: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Period length for computing the stochastic oscillator of the RSI'),
  k_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Period for smoothing the %K line'),
  d_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Period for smoothing the %D line, which is a moving average of %K'),
}).describe('Technical indicator information')

export type GetTimeSeriesStochRsi200ResponseMetaIndicator =
  typeof GetTimeSeriesStochRsi200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesStochRsi200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesStochRsi200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesStochRsi200ResponseMeta =
  typeof GetTimeSeriesStochRsi200ResponseMetaSchema.infer

export const GetTimeSeriesStochRsi200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  k: type('string').describe('K value'),
  d: type('string').describe('D value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesStochRsi200ResponseValuesInner =
  typeof GetTimeSeriesStochRsi200ResponseValuesInnerSchema.infer

export const GetTimeSeriesStochRsi200ResponseSchema = type({
  meta: GetTimeSeriesStochRsi200ResponseMetaSchema,
  values: type(GetTimeSeriesStochRsi200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesStochRsi200Response = typeof GetTimeSeriesStochRsi200ResponseSchema.infer

export const GetStocks200ResponseSchema = type({
  count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Count'),
  data: type(StocksResponseItemSchema).array().describe('List of stock instruments'),
  status: type('string').describe('Response status'),
})

export type GetStocks200Response = typeof GetStocks200ResponseSchema.infer

export const GetTimeSeriesSub200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type_1: type('string').describe(
    'First price data type on which technical indicator is calculated',
  ),
  series_type_2: type('string').describe(
    'Second price data type on which technical indicator is calculated',
  ),
}).describe('Technical indicator information')

export type GetTimeSeriesSub200ResponseMetaIndicator =
  typeof GetTimeSeriesSub200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesSub200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesSub200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesSub200ResponseMeta = typeof GetTimeSeriesSub200ResponseMetaSchema.infer

export const GetTimeSeriesSub200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  sub: type('string').describe('SUB value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesSub200ResponseValuesInner =
  typeof GetTimeSeriesSub200ResponseValuesInnerSchema.infer

export const GetTimeSeriesSub200ResponseSchema = type({
  meta: GetTimeSeriesSub200ResponseMetaSchema,
  values: type(GetTimeSeriesSub200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesSub200Response = typeof GetTimeSeriesSub200ResponseSchema.infer

export const GetTimeSeriesSum200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The time period used for calculation in the indicator'),
}).describe('Technical indicator information')

export type GetTimeSeriesSum200ResponseMetaIndicator =
  typeof GetTimeSeriesSum200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesSum200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesSum200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesSum200ResponseMeta = typeof GetTimeSeriesSum200ResponseMetaSchema.infer

export const GetTimeSeriesSum200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  sum: type('string').describe('Sum value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesSum200ResponseValuesInner =
  typeof GetTimeSeriesSum200ResponseValuesInnerSchema.infer

export const GetTimeSeriesSum200ResponseSchema = type({
  meta: GetTimeSeriesSum200ResponseMetaSchema,
  values: type(GetTimeSeriesSum200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesSum200Response = typeof GetTimeSeriesSum200ResponseSchema.infer

export const GetTimeSeriesSuperTrend200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The period used for calculation in the indicator'),
  multiplier: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe("The factor used to adjust the indicator's sensitivity"),
}).describe('Technical indicator information')

export type GetTimeSeriesSuperTrend200ResponseMetaIndicator =
  typeof GetTimeSeriesSuperTrend200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesSuperTrend200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesSuperTrend200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesSuperTrend200ResponseMeta =
  typeof GetTimeSeriesSuperTrend200ResponseMetaSchema.infer

export const GetTimeSeriesSuperTrend200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  supertrend: type('string').describe('SuperTrend value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesSuperTrend200ResponseValuesInner =
  typeof GetTimeSeriesSuperTrend200ResponseValuesInnerSchema.infer

export const GetTimeSeriesSuperTrend200ResponseSchema = type({
  meta: GetTimeSeriesSuperTrend200ResponseMetaSchema,
  values: type(GetTimeSeriesSuperTrend200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesSuperTrend200Response =
  typeof GetTimeSeriesSuperTrend200ResponseSchema.infer

export const GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The period used for calculation in the indicator'),
  multiplier: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The multiplier used for calculation in the indicator'),
}).describe('Technical indicator information')

export type GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseMetaIndicator =
  typeof GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseMetaSchema = type(
  TimeSeriesIndicatorMetaSchema,
)
  .and(
    type({ 'indicator?': GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseMetaIndicatorSchema }),
  )
  .describe('Json object with request general information')

export type GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseMeta =
  typeof GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseMetaSchema.infer

export const GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  supertrend: type('string').describe('SuperTrend value'),
  heikinhighs: type('string').describe('Heikin-Ashi high values'),
  heikinopens: type('string').describe('Heikin-Ashi open values'),
  heikincloses: type('string').describe('Heikin-Ashi close values'),
  heikinlows: type('string').describe('Heikin-Ashi low values'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseValuesInner =
  typeof GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseValuesInnerSchema.infer

export const GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseSchema = type({
  meta: GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseMetaSchema,
  values: type(GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesSuperTrendHeikinAshiCandles200Response =
  typeof GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseSchema.infer

export const GetSymbolSearch200ResponseSchema = type({
  data: type(SymbolSearchResponseItemSchema)
    .array()
    .describe('List of symbols matching the search criteria'),
  status: type('string').describe('Status of the response'),
})

export type GetSymbolSearch200Response = typeof GetSymbolSearch200ResponseSchema.infer

export const GetTimeSeriesT3ma200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The time period used for calculation in the indicator'),
  v_factor: type('number').describe("The factor used to adjust the indicator's volatility"),
}).describe('Technical indicator information')

export type GetTimeSeriesT3ma200ResponseMetaIndicator =
  typeof GetTimeSeriesT3ma200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesT3ma200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesT3ma200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesT3ma200ResponseMeta = typeof GetTimeSeriesT3ma200ResponseMetaSchema.infer

export const GetTimeSeriesT3ma200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  t3ma: type('string').describe('T3MA value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesT3ma200ResponseValuesInner =
  typeof GetTimeSeriesT3ma200ResponseValuesInnerSchema.infer

export const GetTimeSeriesT3ma200ResponseSchema = type({
  meta: GetTimeSeriesT3ma200ResponseMetaSchema,
  values: type(GetTimeSeriesT3ma200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesT3ma200Response = typeof GetTimeSeriesT3ma200ResponseSchema.infer

export const GetTaxInfo200ResponseMetaSchema = type({
  symbol: type('string').describe(
    'The ticker symbol of an instrument for which data was requested',
  ),
  name: type('string').describe('The instrument name'),
  exchange: type('string').describe('The exchange name where the instrument is traded'),
  mic_code: type('string').describe(
    'The Market Identifier Code (MIC) of the exchange where the instrument is traded',
  ),
  country: type('string').describe('The instrument country name'),
}).describe('Metadata about the requested instrument')

export type GetTaxInfo200ResponseMeta = typeof GetTaxInfo200ResponseMetaSchema.infer

export const GetTaxInfo200ResponseDataSchema = type({
  tax_indicator: type('string').describe(
    'The instrument tax indicator, can be `null`, `us_1446f`, `spanish_ftt`, `uk_stamp_duty`, `hk_stamp_duty`, `french_ftt` or `italian_ftt`',
  ),
}).describe('Tax information data containing the tax indicator for the requested instrument')

export type GetTaxInfo200ResponseData = typeof GetTaxInfo200ResponseDataSchema.infer

export const GetTaxInfo200ResponseSchema = type({
  meta: GetTaxInfo200ResponseMetaSchema,
  data: GetTaxInfo200ResponseDataSchema,
  status: type('string').describe('The status of the request, e.g., `ok`, `error`'),
})

export type GetTaxInfo200Response = typeof GetTaxInfo200ResponseSchema.infer

export const GetTechnicalIndicators200ResponseDataValueSchema = type({
  enable: type('boolean').describe(
    'If the indicator is tested, approved and is recommended for use returns <code>true</code>, otherwise returns <code>false</code>',
  ),
  full_name: type('string').describe('Full indicator name'),
  description: type('string').describe('Brief description of the indicator'),
  type: type('string').describe('Group to which indicator belongs to'),
  overlay: type('boolean').describe(
    'If indicator should be plotted over price bars returns <code>true</code>, otherwise returns <code>false</code>',
  ),
  'output_values?': TechnicalIndicatorsResponseMacdOutputValuesSchema,
  'parameters?': TechnicalIndicatorsResponseMacdParametersSchema,
  'tinting?': TechnicalIndicatorsResponseMacdTintingSchema,
})

export type GetTechnicalIndicators200ResponseDataValue =
  typeof GetTechnicalIndicators200ResponseDataValueSchema.infer

export const GetTechnicalIndicators200ResponseSchema = type({
  data: type({ '[string]': GetTechnicalIndicators200ResponseDataValueSchema }).describe(
    'Map of technical indicators available at Twelve Data API',
  ),
  status: type('string').describe('Response status'),
})

export type GetTechnicalIndicators200Response = typeof GetTechnicalIndicators200ResponseSchema.infer

export const GetTimeSeriesTema200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The time period used for calculation in the indicator'),
}).describe('Technical indicator information')

export type GetTimeSeriesTema200ResponseMetaIndicator =
  typeof GetTimeSeriesTema200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesTema200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesTema200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesTema200ResponseMeta = typeof GetTimeSeriesTema200ResponseMetaSchema.infer

export const GetTimeSeriesTema200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  tema: type('string').describe('TEMA value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesTema200ResponseValuesInner =
  typeof GetTimeSeriesTema200ResponseValuesInnerSchema.infer

export const GetTimeSeriesTema200ResponseSchema = type({
  meta: GetTimeSeriesTema200ResponseMetaSchema,
  values: type(GetTimeSeriesTema200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesTema200Response = typeof GetTimeSeriesTema200ResponseSchema.infer

export const GetTimeSeries200ResponseMetaSchema = type({
  symbol: type('string').describe(
    'The ticker symbol of an instrument for which data was requested.',
  ),
  interval: type('string').describe('The time gap between consecutive data points.'),
  'currency?': type('string').describe('The currency of a traded instrument.'),
  'exchange_timezone?': type('string').describe(
    'The timezone of the exchange where the instrument is traded.',
  ),
  'exchange?': type('string').describe('The exchange name where the instrument is traded.'),
  'mic_code?': type('string').describe(
    'The Market Identifier Code (MIC) of the exchange where the instrument is traded.',
  ),
  type: type('string').describe('The asset class to which the instrument belongs.'),
}).describe('Json object with request general information')

export type GetTimeSeries200ResponseMeta = typeof GetTimeSeries200ResponseMetaSchema.infer

export const GetTimeSeries200ResponseSchema = type({
  meta: GetTimeSeries200ResponseMetaSchema,
  values: type(TimeSeriesItemSchema).array().describe('List of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeries200Response = typeof GetTimeSeries200ResponseSchema.infer

export const GetTimeSeriesCross200ResponseSchema = type({
  meta: CrossMetaSchema,
  values: type(TimeSeriesCrossItemSchema).array().describe('Array of time series data points'),
})

export type GetTimeSeriesCross200Response = typeof GetTimeSeriesCross200ResponseSchema.infer

export const GetTimeSeriesTRange200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
}).describe('Technical indicator information')

export type GetTimeSeriesTRange200ResponseMetaIndicator =
  typeof GetTimeSeriesTRange200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesTRange200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesTRange200ResponseMetaIndicatorSchema }))
  .describe('json object with request general information')

export type GetTimeSeriesTRange200ResponseMeta =
  typeof GetTimeSeriesTRange200ResponseMetaSchema.infer

export const GetTimeSeriesTRange200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  trange: type('string').describe('trange value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesTRange200ResponseValuesInner =
  typeof GetTimeSeriesTRange200ResponseValuesInnerSchema.infer

export const GetTimeSeriesTRange200ResponseSchema = type({
  meta: GetTimeSeriesTRange200ResponseMetaSchema,
  values: type(GetTimeSeriesTRange200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesTRange200Response = typeof GetTimeSeriesTRange200ResponseSchema.infer

export const GetTimeSeriesTrima200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The time period used for calculation in the indicator'),
}).describe('Technical indicator information')

export type GetTimeSeriesTrima200ResponseMetaIndicator =
  typeof GetTimeSeriesTrima200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesTrima200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesTrima200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesTrima200ResponseMeta = typeof GetTimeSeriesTrima200ResponseMetaSchema.infer

export const GetTimeSeriesTrima200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  trima: type('string').describe('TRIMA value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesTrima200ResponseValuesInner =
  typeof GetTimeSeriesTrima200ResponseValuesInnerSchema.infer

export const GetTimeSeriesTrima200ResponseSchema = type({
  meta: GetTimeSeriesTrima200ResponseMetaSchema,
  values: type(GetTimeSeriesTrima200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesTrima200Response = typeof GetTimeSeriesTrima200ResponseSchema.infer

export const GetTimeSeriesTsf200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The time period used for calculation in the indicator'),
}).describe('Technical indicator information')

export type GetTimeSeriesTsf200ResponseMetaIndicator =
  typeof GetTimeSeriesTsf200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesTsf200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesTsf200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesTsf200ResponseMeta = typeof GetTimeSeriesTsf200ResponseMetaSchema.infer

export const GetTimeSeriesTsf200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  tsf: type('string').describe('TSF value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesTsf200ResponseValuesInner =
  typeof GetTimeSeriesTsf200ResponseValuesInnerSchema.infer

export const GetTimeSeriesTsf200ResponseSchema = type({
  meta: GetTimeSeriesTsf200ResponseMetaSchema,
  values: type(GetTimeSeriesTsf200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesTsf200Response = typeof GetTimeSeriesTsf200ResponseSchema.infer

export const GetTimeSeriesTypPrice200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
}).describe('Technical indicator information')

export type GetTimeSeriesTypPrice200ResponseMetaIndicator =
  typeof GetTimeSeriesTypPrice200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesTypPrice200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesTypPrice200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesTypPrice200ResponseMeta =
  typeof GetTimeSeriesTypPrice200ResponseMetaSchema.infer

export const GetTimeSeriesTypPrice200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  typprice: type('string').describe('typprice value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesTypPrice200ResponseValuesInner =
  typeof GetTimeSeriesTypPrice200ResponseValuesInnerSchema.infer

export const GetTimeSeriesTypPrice200ResponseSchema = type({
  meta: GetTimeSeriesTypPrice200ResponseMetaSchema,
  values: type(GetTimeSeriesTypPrice200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesTypPrice200Response = typeof GetTimeSeriesTypPrice200ResponseSchema.infer

export const GetTimeSeriesUltOsc200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  time_period_1: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The first time period used for calculation in the indicator'),
  time_period_2: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The second time period used for calculation in the indicator'),
  time_period_3: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The third time period used for calculation in the indicator'),
}).describe('Technical indicator information')

export type GetTimeSeriesUltOsc200ResponseMetaIndicator =
  typeof GetTimeSeriesUltOsc200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesUltOsc200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesUltOsc200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesUltOsc200ResponseMeta =
  typeof GetTimeSeriesUltOsc200ResponseMetaSchema.infer

export const GetTimeSeriesUltOsc200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  ultosc: type('string').describe('Ultimate Oscillator value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesUltOsc200ResponseValuesInner =
  typeof GetTimeSeriesUltOsc200ResponseValuesInnerSchema.infer

export const GetTimeSeriesUltOsc200ResponseSchema = type({
  meta: GetTimeSeriesUltOsc200ResponseMetaSchema,
  values: type(GetTimeSeriesUltOsc200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesUltOsc200Response = typeof GetTimeSeriesUltOsc200ResponseSchema.infer

export const GetTimeSeriesVar200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The time period used for calculation in the indicator'),
}).describe('Technical indicator information')

export type GetTimeSeriesVar200ResponseMetaIndicator =
  typeof GetTimeSeriesVar200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesVar200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesVar200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesVar200ResponseMeta = typeof GetTimeSeriesVar200ResponseMetaSchema.infer

export const GetTimeSeriesVar200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  var: type('string').describe('VAR value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesVar200ResponseValuesInner =
  typeof GetTimeSeriesVar200ResponseValuesInnerSchema.infer

export const GetTimeSeriesVar200ResponseSchema = type({
  meta: GetTimeSeriesVar200ResponseMetaSchema,
  values: type(GetTimeSeriesVar200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesVar200Response = typeof GetTimeSeriesVar200ResponseSchema.infer

export const GetTimeSeriesVwap200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  'sd_time_period?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Standard deviation time period'),
  'sd?': type('number').describe('Standard deviation value'),
}).describe('Technical indicator information')

export type GetTimeSeriesVwap200ResponseMetaIndicator =
  typeof GetTimeSeriesVwap200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesVwap200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesVwap200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesVwap200ResponseMeta = typeof GetTimeSeriesVwap200ResponseMetaSchema.infer

export const GetTimeSeriesVwap200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  'vwap_lower?': type('string').describe('VWAP lower value'),
  vwap: type('string').describe('VWAP value'),
  'vwap_upper?': type('string').describe('VWAP upper value'),
})

export type GetTimeSeriesVwap200ResponseValuesInner =
  typeof GetTimeSeriesVwap200ResponseValuesInnerSchema.infer

export const GetTimeSeriesVwap200ResponseSchema = type({
  meta: GetTimeSeriesVwap200ResponseMetaSchema,
  values: type(GetTimeSeriesVwap200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesVwap200Response = typeof GetTimeSeriesVwap200ResponseSchema.infer

export const GetTimeSeriesWclPrice200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
}).describe('Technical indicator information')

export type GetTimeSeriesWclPrice200ResponseMetaIndicator =
  typeof GetTimeSeriesWclPrice200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesWclPrice200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesWclPrice200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesWclPrice200ResponseMeta =
  typeof GetTimeSeriesWclPrice200ResponseMetaSchema.infer

export const GetTimeSeriesWclPrice200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  wclprice: type('string').describe('wclprice value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesWclPrice200ResponseValuesInner =
  typeof GetTimeSeriesWclPrice200ResponseValuesInnerSchema.infer

export const GetTimeSeriesWclPrice200ResponseSchema = type({
  meta: GetTimeSeriesWclPrice200ResponseMetaSchema,
  values: type(GetTimeSeriesWclPrice200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesWclPrice200Response = typeof GetTimeSeriesWclPrice200ResponseSchema.infer

export const GetTimeSeriesWillR200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The time period used for calculation in the indicator'),
}).describe('Technical indicator information')

export type GetTimeSeriesWillR200ResponseMetaIndicator =
  typeof GetTimeSeriesWillR200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesWillR200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesWillR200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesWillR200ResponseMeta = typeof GetTimeSeriesWillR200ResponseMetaSchema.infer

export const GetTimeSeriesWillR200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  willr: type('string').describe('Williams %R value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesWillR200ResponseValuesInner =
  typeof GetTimeSeriesWillR200ResponseValuesInnerSchema.infer

export const GetTimeSeriesWillR200ResponseSchema = type({
  meta: GetTimeSeriesWillR200ResponseMetaSchema,
  values: type(GetTimeSeriesWillR200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesWillR200Response = typeof GetTimeSeriesWillR200ResponseSchema.infer

export const GetTimeSeriesWma200ResponseMetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
  time_period: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The time period used for calculation in the indicator'),
}).describe('Technical indicator information')

export type GetTimeSeriesWma200ResponseMetaIndicator =
  typeof GetTimeSeriesWma200ResponseMetaIndicatorSchema.infer

export const GetTimeSeriesWma200ResponseMetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': GetTimeSeriesWma200ResponseMetaIndicatorSchema }))
  .describe('Json object with request general information')

export type GetTimeSeriesWma200ResponseMeta = typeof GetTimeSeriesWma200ResponseMetaSchema.infer

export const GetTimeSeriesWma200ResponseValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  wma: type('string').describe('WMA value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type GetTimeSeriesWma200ResponseValuesInner =
  typeof GetTimeSeriesWma200ResponseValuesInnerSchema.infer

export const GetTimeSeriesWma200ResponseSchema = type({
  meta: GetTimeSeriesWma200ResponseMetaSchema,
  values: type(GetTimeSeriesWma200ResponseValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type GetTimeSeriesWma200Response = typeof GetTimeSeriesWma200ResponseSchema.infer

export const InlineObjectSchema = type({
  data: type(GetAssetsResponseItemSchema).array().describe('List of assets with their details'),
})

export type InlineObject = typeof InlineObjectSchema.infer

export const InlineObject1Schema = type({
  count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Count'),
  data: type(IndexSchema).array().describe('List of indices'),
  status: type('string').describe('Response status'),
})

export type InlineObject1 = typeof InlineObject1Schema.infer

export const InlineObject2ExpensesSchema = type({
  'expense_ratio_gross?': 'number',
  'expense_ratio_net?': 'number',
})

export type InlineObject2Expenses = typeof InlineObject2ExpensesSchema.infer

export const InlineObject2MinimumsSchema = type({
  'additional_investment?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'additional_ira_investment?': type({}),
  'initial_investment?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'initial_ira_investment?': type({}),
})

export type InlineObject2Minimums = typeof InlineObject2MinimumsSchema.infer

export const InlineObject2PricingSchema = type({
  '12_month_high?': 'number',
  '12_month_low?': 'number',
  'last_month?': 'number',
  'nav?': 'number',
})

export type InlineObject2Pricing = typeof InlineObject2PricingSchema.infer

export const InlineObject2Schema = type({
  'brokerages?': 'string[]',
  'expenses?': InlineObject2ExpensesSchema,
  'minimums?': InlineObject2MinimumsSchema,
  'pricing?': InlineObject2PricingSchema,
})

export type InlineObject2 = typeof InlineObject2Schema.infer

export const InlineObject3Schema = type({
  'performance_rating?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'return_rating?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'risk_rating?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type InlineObject3 = typeof InlineObject3Schema.infer

export const InlineObject4Schema = type({
  'corporate_aum?': 'number',
  'corporate_esg_pillars?': type({ '[string]': 'number' }),
  'score?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'sustainable_investment?': 'boolean',
})

export type InlineObject4 = typeof InlineObject4Schema.infer

export const InlineObject5Schema = type({
  'calls?': type(OptionSideSchema).array(),
  'puts?': type(OptionSideSchema).array(),
})

export type InlineObject5 = typeof InlineObject5Schema.infer

export const InlineObject6Schema = type({ 'dates?': 'string[]' })

export type InlineObject6 = typeof InlineObject6Schema.infer

export const InlineObject7Schema = type({
  data: type(StockExchangeSchema).array(),
  status: type('string').describe('Response status'),
})

export type InlineObject7 = typeof InlineObject7Schema.infer

export const InlineObject8MetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
}).describe('Technical indicator information')

export type InlineObject8MetaIndicator = typeof InlineObject8MetaIndicatorSchema.infer

export const InlineObject8MetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': InlineObject8MetaIndicatorSchema }))
  .describe('Json object with request general information')

export type InlineObject8Meta = typeof InlineObject8MetaSchema.infer

export const InlineObject8ValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  acos: type('string').describe('ACOS value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type InlineObject8ValuesInner = typeof InlineObject8ValuesInnerSchema.infer

export const InlineObject8Schema = type({
  meta: InlineObject8MetaSchema,
  values: type(InlineObject8ValuesInnerSchema).array().describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type InlineObject8 = typeof InlineObject8Schema.infer

export const InlineObject9MetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
}).describe('Technical indicator information')

export type InlineObject9MetaIndicator = typeof InlineObject9MetaIndicatorSchema.infer

export const InlineObject9MetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': InlineObject9MetaIndicatorSchema }))
  .describe('Json object with request general information')

export type InlineObject9Meta = typeof InlineObject9MetaSchema.infer

export const InlineObject9ValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  asin: type('string').describe('ASIN value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type InlineObject9ValuesInner = typeof InlineObject9ValuesInnerSchema.infer

export const InlineObject9Schema = type({
  meta: InlineObject9MetaSchema,
  values: type(InlineObject9ValuesInnerSchema).array().describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type InlineObject9 = typeof InlineObject9Schema.infer

export const InlineObject10MetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
}).describe('Technical indicator information')

export type InlineObject10MetaIndicator = typeof InlineObject10MetaIndicatorSchema.infer

export const InlineObject10MetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': InlineObject10MetaIndicatorSchema }))
  .describe('Json object with request general information')

export type InlineObject10Meta = typeof InlineObject10MetaSchema.infer

export const InlineObject10ValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  atan: type('string').describe('ATAN value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type InlineObject10ValuesInner = typeof InlineObject10ValuesInnerSchema.infer

export const InlineObject10Schema = type({
  meta: InlineObject10MetaSchema,
  values: type(InlineObject10ValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type InlineObject10 = typeof InlineObject10Schema.infer

export const InlineObject11MetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
}).describe('Technical indicator information')

export type InlineObject11MetaIndicator = typeof InlineObject11MetaIndicatorSchema.infer

export const InlineObject11MetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': InlineObject11MetaIndicatorSchema }))
  .describe('Json object with request general information')

export type InlineObject11Meta = typeof InlineObject11MetaSchema.infer

export const InlineObject11ValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  cos: type('string').describe('COS value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type InlineObject11ValuesInner = typeof InlineObject11ValuesInnerSchema.infer

export const InlineObject11Schema = type({
  meta: InlineObject11MetaSchema,
  values: type(InlineObject11ValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type InlineObject11 = typeof InlineObject11Schema.infer

export const InlineObject12MetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
}).describe('Technical indicator information')

export type InlineObject12MetaIndicator = typeof InlineObject12MetaIndicatorSchema.infer

export const InlineObject12MetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': InlineObject12MetaIndicatorSchema }))
  .describe('Json object with request general information')

export type InlineObject12Meta = typeof InlineObject12MetaSchema.infer

export const InlineObject12ValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  cosh: type('string').describe('COSH value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type InlineObject12ValuesInner = typeof InlineObject12ValuesInnerSchema.infer

export const InlineObject12Schema = type({
  meta: InlineObject12MetaSchema,
  values: type(InlineObject12ValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type InlineObject12 = typeof InlineObject12Schema.infer

export const InlineObject13MetaIndicatorSchema = type({
  'ma_type?': 'string',
  'max_period?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'min_period?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': 'string',
  'periods?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
  'series_type?': 'string',
})

export type InlineObject13MetaIndicator = typeof InlineObject13MetaIndicatorSchema.infer

export const InlineObject13MetaSchema = type(TimeSeriesIndicatorMetaSchema).and(
  type({ 'indicator?': InlineObject13MetaIndicatorSchema }),
)

export type InlineObject13Meta = typeof InlineObject13MetaSchema.infer

export const InlineObject13ValuesInnerSchema = type({
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'datetime?': 'string',
  'mavp?': 'string',
})

export type InlineObject13ValuesInner = typeof InlineObject13ValuesInnerSchema.infer

export const InlineObject13Schema = type({
  'meta?': InlineObject13MetaSchema,
  'values?': type(InlineObject13ValuesInnerSchema).array(),
})

export type InlineObject13 = typeof InlineObject13Schema.infer

export const InlineObject14MetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
}).describe('Technical indicator information')

export type InlineObject14MetaIndicator = typeof InlineObject14MetaIndicatorSchema.infer

export const InlineObject14MetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': InlineObject14MetaIndicatorSchema }))
  .describe('Json object with request general information')

export type InlineObject14Meta = typeof InlineObject14MetaSchema.infer

export const InlineObject14ValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  sin: type('string').describe('SIN value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type InlineObject14ValuesInner = typeof InlineObject14ValuesInnerSchema.infer

export const InlineObject14Schema = type({
  meta: InlineObject14MetaSchema,
  values: type(InlineObject14ValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type InlineObject14 = typeof InlineObject14Schema.infer

export const InlineObject15MetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
}).describe('Technical indicator information')

export type InlineObject15MetaIndicator = typeof InlineObject15MetaIndicatorSchema.infer

export const InlineObject15MetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': InlineObject15MetaIndicatorSchema }))
  .describe('Json object with request general information')

export type InlineObject15Meta = typeof InlineObject15MetaSchema.infer

export const InlineObject15ValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  sinh: type('string').describe('SINH value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type InlineObject15ValuesInner = typeof InlineObject15ValuesInnerSchema.infer

export const InlineObject15Schema = type({
  meta: InlineObject15MetaSchema,
  values: type(InlineObject15ValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type InlineObject15 = typeof InlineObject15Schema.infer

export const InlineObject16MetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
}).describe('Technical indicator information')

export type InlineObject16MetaIndicator = typeof InlineObject16MetaIndicatorSchema.infer

export const InlineObject16MetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': InlineObject16MetaIndicatorSchema }))
  .describe('Json object with request general information')

export type InlineObject16Meta = typeof InlineObject16MetaSchema.infer

export const InlineObject16ValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  tan: type('string').describe('TAN value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type InlineObject16ValuesInner = typeof InlineObject16ValuesInnerSchema.infer

export const InlineObject16Schema = type({
  meta: InlineObject16MetaSchema,
  values: type(InlineObject16ValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type InlineObject16 = typeof InlineObject16Schema.infer

export const InlineObject17MetaIndicatorSchema = type({
  name: type('string').describe('Name of the technical indicator'),
  series_type: type('string').describe('Price type on which technical indicator is calculated'),
}).describe('Technical indicator information')

export type InlineObject17MetaIndicator = typeof InlineObject17MetaIndicatorSchema.infer

export const InlineObject17MetaSchema = type(TimeSeriesIndicatorMetaSchema)
  .and(type({ 'indicator?': InlineObject17MetaIndicatorSchema }))
  .describe('Json object with request general information')

export type InlineObject17Meta = typeof InlineObject17MetaSchema.infer

export const InlineObject17ValuesInnerSchema = type({
  datetime: type('string').describe(
    'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  ),
  tanh: type('string').describe('TANH value'),
  'open?': type('string').describe(
    'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
  ),
  'high?': type('string').describe(
    'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'low?': type('string').describe(
    'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
  'close?': type('string').describe(
    'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
  ),
  'volume?': type('string').describe(
    'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
  ),
})

export type InlineObject17ValuesInner = typeof InlineObject17ValuesInnerSchema.infer

export const InlineObject17Schema = type({
  meta: InlineObject17MetaSchema,
  values: type(InlineObject17ValuesInnerSchema)
    .array()
    .describe('Array of time series data points'),
  status: type('string').describe('Response status'),
})

export type InlineObject17 = typeof InlineObject17Schema.infer

export const IntervalEnumSchema = type(
  "'1min' | '5min' | '15min' | '30min' | '45min' | '1h' | '2h' | '4h' | '8h' | '1day' | '1week' | '1month'",
)

export type IntervalEnum = typeof IntervalEnumSchema.infer

export const TypeEnumSchema = type.enumerated(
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
)

export type TypeEnum = typeof TypeEnumSchema.infer

export const OrderEnumSchema = type("'asc' | 'desc'")

export type OrderEnum = typeof OrderEnumSchema.infer

export const FormatEnumSchema = type("'JSON' | 'CSV'")

export type FormatEnum = typeof FormatEnumSchema.infer

export const AdjustEnumSchema = type("'all' | 'splits' | 'dividends' | 'none'")

export type AdjustEnum = typeof AdjustEnumSchema.infer

export const SeriesTypeEnumSchema = type("'close' | 'open' | 'high' | 'low' | 'volume'")

export type SeriesTypeEnum = typeof SeriesTypeEnumSchema.infer

export const RatingChangeEnumSchema = type(
  "'Maintains' | 'Upgrade' | 'Downgrade' | 'Initiates' | 'Reiterates'",
)

export type RatingChangeEnum = typeof RatingChangeEnumSchema.infer

export const MaTypeEnumSchema = type(
  "'SMA' | 'EMA' | 'WMA' | 'DEMA' | 'TEMA' | 'TRIMA' | 'KAMA' | 'MAMA' | 'T3MA'",
)

export type MaTypeEnum = typeof MaTypeEnumSchema.infer

export const PeriodEnumSchema = type("'annual' | 'quarterly'")

export type PeriodEnum = typeof PeriodEnumSchema.infer

export const RangeEnumSchema = type(
  "'last' | 'next' | '1m' | '3m' | '6m' | 'ytd' | '1y' | '2y' | '5y' | 'full'",
)

export type RangeEnum = typeof RangeEnumSchema.infer

export const PeriodEarningsEnumSchema = type("'latest' | 'next'")

export type PeriodEarningsEnum = typeof PeriodEarningsEnumSchema.infer

export const EndpointEnumSchema = type.enumerated(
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
)

export type EndpointEnum = typeof EndpointEnumSchema.infer

export const MarketEnumSchema = type("'stocks' | 'etf' | 'mutual_funds' | 'forex' | 'crypto'")

export type MarketEnum = typeof MarketEnumSchema.infer

export const DirectionEnumSchema = type("'gainers' | 'losers'")

export type DirectionEnum = typeof DirectionEnumSchema.infer

export const FormatMoneyMarketFundsListEnumSchema = type("'json' | 'csv'")

export type FormatMoneyMarketFundsListEnum = typeof FormatMoneyMarketFundsListEnumSchema.infer

export const SourceEnumSchema = type("'ofac' | 'uk' | 'eu' | 'au'")

export type SourceEnum = typeof SourceEnumSchema.infer

export const RangeSplitsEnumSchema = type(
  "'last' | '1m' | '3m' | '6m' | 'ytd' | '1y' | '2y' | '5y' | 'full'",
)

export type RangeSplitsEnum = typeof RangeSplitsEnumSchema.infer

export const SeriesTypeStochrsiEnumSchema = type("'open' | 'high' | 'low' | 'close'")

export type SeriesTypeStochrsiEnum = typeof SeriesTypeStochrsiEnumSchema.infer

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
      schema: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    },
    symbol: { description: 'The exchange symbol ticker', schema: type('string') },
    datetime: { description: 'The last updated datetime timestamp', schema: type('string') },
    high: { description: 'The highest price for the symbol today', schema: type('number') },
    mic_code: {
      description: 'Market identifier code (MIC) under ISO 10383 standard',
      schema: type('string'),
    },
    last: {
      description: 'The latest available price for the symbol today',
      schema: type('number'),
    },
    low: { description: 'The lowest price for the symbol today', schema: type('number') },
    change: {
      description: 'The value of the change since the previous day',
      schema: type('number'),
    },
    name: { description: 'The official name of the instrument', schema: type('string') },
    exchange: { description: 'Exchange where instrument is traded', schema: type('string') },
    percent_change: {
      description: 'The percentage change since the previous day',
      schema: type('number'),
    },
  },
}
export const MarketStateResponseResponse = {
  content: { 'application/json': { schema: type(MarketStateResponseItemSchema).array() } },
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
  content: { 'application/json': { schema: type(DividendsCalendarItemSchema).array() } },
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
      schema: type({ '[string]': type(GetIpoCalendar200ResponseValueInnerSchema).array() }),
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
  content: { 'application/json': { schema: type(SplitsCalendarResponseItemSchema).array() } },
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
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesAd200ResponseSchema['~standard'] },
})

export const getAddHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type_1?': SeriesTypeEnumSchema,
      'series_type_2?': SeriesTypeEnumSchema,
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesAdd200ResponseSchema['~standard'] },
})

export const getAdoscHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'fast_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'slow_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesAdOsc200ResponseSchema['~standard'] },
})

export const getAdxHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesAdx200ResponseSchema['~standard'] },
})

export const getAdxrHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesAdxr200ResponseSchema['~standard'] },
})

export const getAnalystRatingsLightHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'exchange?': 'string',
      'mic_code?': 'string',
      'rating_change?': RatingChangeEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'country?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetAnalystRatingsLight200ResponseSchema['~standard'] },
})

export const getAnalystRatingsUsEquitiesHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'exchange?': 'string',
      'mic_code?': 'string',
      'rating_change?': RatingChangeEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GetAnalystRatingsUsEquities200ResponseSchema['~standard'] },
})

export const getApiUsageHandler = defineHandler({
  query: {
    '~standard': type({
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'timezone?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetApiUsage200ResponseSchema['~standard'] },
})

export const getApoHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'fast_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'slow_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'ma_type?': MaTypeEnumSchema,
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesApo200ResponseSchema['~standard'] },
})

export const getAroonHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesAroon200ResponseSchema['~standard'] },
})

export const getAroonoscHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesAroonOsc200ResponseSchema['~standard'] },
})

export const getAtrHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesAtr200ResponseSchema['~standard'] },
})

export const getAvgHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesAvg200ResponseSchema['~standard'] },
})

export const getAvgpriceHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesAvgPrice200ResponseSchema['~standard'] },
})

export const getBalanceSheetHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'period?': PeriodEnumSchema,
      'start_date?': 'string',
      'end_date?': 'string',
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GetBalanceSheet200ResponseSchema['~standard'] },
})

export const getBalanceSheetConsolidatedHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'period?': PeriodEnumSchema,
      'start_date?': 'string',
      'end_date?': 'string',
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GetBalanceSheetConsolidated200ResponseSchema['~standard'] },
})

export const postBatchHandler = defineHandler({
  json: { '~standard': type({ '[string]': AdvancedRequestValueSchema })['~standard'] },
  response: { '~standard': Advanced200ResponseSchema['~standard'] },
})

export const getBbandsHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'sd?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'ma_type?': MaTypeEnumSchema,
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesBBands200ResponseSchema['~standard'] },
})

export const getBetaHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type_1?': SeriesTypeEnumSchema,
      'series_type_2?': SeriesTypeEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesBeta200ResponseSchema['~standard'] },
})

export const getBondsHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'show_plan?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GetBonds200ResponseSchema['~standard'] },
})

export const getBopHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesBop200ResponseSchema['~standard'] },
})

export const getCashFlowHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'period?': PeriodEnumSchema,
      'start_date?': 'string',
      'end_date?': 'string',
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GetCashFlow200ResponseSchema['~standard'] },
})

export const getCashFlowConsolidatedHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'period?': PeriodEnumSchema,
      'start_date?': 'string',
      'end_date?': 'string',
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GetCashFlowConsolidated200ResponseSchema['~standard'] },
})

export const getCciHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesCci200ResponseSchema['~standard'] },
})

export const getCeilHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesCeil200ResponseSchema['~standard'] },
})

export const getCmoHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesCmo200ResponseSchema['~standard'] },
})

export const getCommoditiesHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'category?': 'string',
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GetCommodities200ResponseSchema['~standard'] },
})

export const getCoppockHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'wma_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'long_roc_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'short_roc_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesCoppock200ResponseSchema['~standard'] },
})

export const getCorrelHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type_1?': SeriesTypeEnumSchema,
      'series_type_2?': SeriesTypeEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesCorrel200ResponseSchema['~standard'] },
})

export const getCountriesHandler = defineHandler({
  response: { '~standard': GetCountries200ResponseSchema['~standard'] },
})

export const getCrossListingsHandler = defineHandler({
  query: {
    '~standard': type({
      symbol: 'string',
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetCrossListings200ResponseSchema['~standard'] },
})

export const getCrsiHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'rsi_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'up_down_length?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'percent_rank_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesCrsi200ResponseSchema['~standard'] },
})

export const getCryptocurrenciesHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'exchange?': 'string',
      'currency_base?': 'string',
      'currency_quote?': 'string',
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GetCryptocurrencies200ResponseSchema['~standard'] },
})

export const getCryptocurrencyExchangesHandler = defineHandler({
  query: {
    '~standard': type({ 'format?': FormatEnumSchema, 'delimiter?': 'string' })['~standard'],
  },
  response: { '~standard': GetCryptocurrencyExchanges200ResponseSchema['~standard'] },
})

export const getCurrencyConversionHandler = defineHandler({
  query: {
    '~standard': type({
      symbol: 'string',
      amount: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'date?': 'string',
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'timezone?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetCurrencyConversion200ResponseSchema['~standard'] },
})

export const getDemaHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesDema200ResponseSchema['~standard'] },
})

export const getDirectHoldersHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetDirectHolders200ResponseSchema['~standard'] },
})

export const getDivHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type_1?': SeriesTypeEnumSchema,
      'series_type_2?': SeriesTypeEnumSchema,
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesDiv200ResponseSchema['~standard'] },
})

export const getDividendsHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'range?': RangeEnumSchema,
      'start_date?': 'string',
      'end_date?': 'string',
      'adjust?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetDividends200ResponseSchema['~standard'] },
})

export const getDividendsCalendarHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': type(DividendsCalendarItemSchema).array()['~standard'] },
})

export const getDpoHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'centered?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesDpo200ResponseSchema['~standard'] },
})

export const getDxHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesDx200ResponseSchema['~standard'] },
})

export const getEarliestTimestampHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'exchange?': 'string',
      'mic_code?': 'string',
      'timezone?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetEarliestTimestamp200ResponseSchema['~standard'] },
})

export const getEarningsHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'period?': PeriodEarningsEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GetEarnings200ResponseSchema['~standard'] },
})

export const getEarningsCalendarHandler = defineHandler({
  query: {
    '~standard': type({
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GetEarningsCalendar200ResponseSchema['~standard'] },
})

export const getEarningsEstimateHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'country?': 'string',
      'exchange?': 'string',
      'mic_code?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetEarningsEstimate200ResponseSchema['~standard'] },
})

export const getEdgarFilingsArchiveHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'form_type?': 'string',
      'filled_from?': 'string',
      'filled_to?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'page_size?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GetEdgarFilingsArchive200ResponseSchema['~standard'] },
})

export const getEmaHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesEma200ResponseSchema['~standard'] },
})

export const getEodHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'date?': 'string',
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GetEod200ResponseSchema['~standard'] },
})

export const getEpsRevisionsHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'country?': 'string',
      'exchange?': 'string',
      'mic_code?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetEpsRevisions200ResponseSchema['~standard'] },
})

export const getEpsTrendHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'country?': 'string',
      'exchange?': 'string',
      'mic_code?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetEpsTrend200ResponseSchema['~standard'] },
})

export const getEtfsHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'cik?': 'string',
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'show_plan?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_delisted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GetEtf200ResponseSchema['~standard'] },
})

export const getEtfsFamilyHandler = defineHandler({
  query: { '~standard': type({ 'country?': 'string', 'fund_family?': 'string' })['~standard'] },
  response: { '~standard': GetETFsFamily200ResponseSchema['~standard'] },
})

export const getEtfsListHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'cik?': 'string',
      'country?': 'string',
      'fund_family?': 'string',
      'fund_type?': 'string',
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GetETFsList200ResponseSchema['~standard'] },
})

export const getEtfsTypeHandler = defineHandler({
  query: { '~standard': type({ 'country?': 'string', 'fund_type?': 'string' })['~standard'] },
  response: { '~standard': GetETFsType200ResponseSchema['~standard'] },
})

export const getEtfsWorldHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'country?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GetETFsWorld200ResponseSchema['~standard'] },
})

export const getEtfsWorldCompositionHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'country?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GetETFsWorldComposition200ResponseSchema['~standard'] },
})

export const getEtfsWorldPerformanceHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'country?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GetETFsWorldPerformance200ResponseSchema['~standard'] },
})

export const getEtfsWorldRiskHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'country?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GetETFsWorldRisk200ResponseSchema['~standard'] },
})

export const getEtfsWorldSummaryHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'country?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GetETFsWorldSummary200ResponseSchema['~standard'] },
})

export const getExchangeRateHandler = defineHandler({
  query: {
    '~standard': type({
      symbol: 'string',
      'date?': 'string',
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'timezone?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetExchangeRate200ResponseSchema['~standard'] },
})

export const getExchangeScheduleHandler = defineHandler({
  query: {
    '~standard': type({
      'mic_name?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'date?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetExchangeSchedule200ResponseSchema['~standard'] },
})

export const getExchangesHandler = defineHandler({
  query: {
    '~standard': type({
      'type?': TypeEnumSchema,
      'name?': 'string',
      'code?': 'string',
      'country?': 'string',
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'show_plan?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetExchanges200ResponseSchema['~standard'] },
})

export const getExpHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesExp200ResponseSchema['~standard'] },
})

export const getFloorHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesFloor200ResponseSchema['~standard'] },
})

export const getForexPairsHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'currency_base?': 'string',
      'currency_quote?': 'string',
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GetForexPairs200ResponseSchema['~standard'] },
})

export const getFundHoldersHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetFundHolders200ResponseSchema['~standard'] },
})

export const getFundsHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'cik?': 'string',
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'show_plan?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GetFunds200ResponseSchema['~standard'] },
})

export const getGrowthEstimatesHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'country?': 'string',
      'exchange?': 'string',
      'mic_code?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetGrowthEstimates200ResponseSchema['~standard'] },
})

export const getHeikinashicandlesHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesHeikinashiCandles200ResponseSchema['~standard'] },
})

export const getHlc3Handler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesHlc3200ResponseSchema['~standard'] },
})

export const getHtDcperiodHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesHtDcPeriod200ResponseSchema['~standard'] },
})

export const getHtDcphaseHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesHtDcPhase200ResponseSchema['~standard'] },
})

export const getHtPhasorHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesHtPhasor200ResponseSchema['~standard'] },
})

export const getHtSineHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesHtSine200ResponseSchema['~standard'] },
})

export const getHtTrendlineHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesHtTrendline200ResponseSchema['~standard'] },
})

export const getHtTrendmodeHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesHtTrendMode200ResponseSchema['~standard'] },
})

export const getIchimokuHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'conversion_line_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'base_line_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'leading_span_b_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'lagging_span_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ahead_span_period?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesIchimoku200ResponseSchema['~standard'] },
})

export const getIncomeStatementHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'period?': PeriodEnumSchema,
      'start_date?': 'string',
      'end_date?': 'string',
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GetIncomeStatement200ResponseSchema['~standard'] },
})

export const getIncomeStatementConsolidatedHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'period?': PeriodEnumSchema,
      'start_date?': 'string',
      'end_date?': 'string',
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GetIncomeStatementConsolidated200ResponseSchema['~standard'] },
})

export const getInsiderTransactionsHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetInsiderTransactions200ResponseSchema['~standard'] },
})

export const getInstitutionalHoldersHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetInstitutionalHolders200ResponseSchema['~standard'] },
})

export const getInstrumentTypeHandler = defineHandler({
  response: { '~standard': GetInstrumentType200ResponseSchema['~standard'] },
})

export const getIntervalsHandler = defineHandler({
  response: { '~standard': GetIntervals200ResponseSchema['~standard'] },
})

export const getIpoCalendarHandler = defineHandler({
  query: {
    '~standard': type({
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({ '[string]': type(GetIpoCalendar200ResponseValueInnerSchema).array() })[
      '~standard'
    ],
  },
})

export const getKamaHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesKama200ResponseSchema['~standard'] },
})

export const getKeltnerHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'atr_time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'multiplier?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'series_type?': SeriesTypeEnumSchema,
      'ma_type?': MaTypeEnumSchema,
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesKeltner200ResponseSchema['~standard'] },
})

export const getKeyExecutivesHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetKeyExecutives200ResponseSchema['~standard'] },
})

export const getKstHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'roc_period_1?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'roc_period_2?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'roc_period_3?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'roc_period_4?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'sma_period_1?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'sma_period_2?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'sma_period_3?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'sma_period_4?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'signal_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesKst200ResponseSchema['~standard'] },
})

export const getLastChangeEndpointHandler = defineHandler({
  param: { '~standard': type({ endpoint: EndpointEnumSchema })['~standard'] },
  query: {
    '~standard': type({
      'start_date?': 'string',
      'symbol?': 'string',
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GetLastChanges200ResponseSchema['~standard'] },
})

export const getLinearregHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesLinearReg200ResponseSchema['~standard'] },
})

export const getLinearregangleHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesLinearRegAngle200ResponseSchema['~standard'] },
})

export const getLinearreginterceptHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesLinearRegIntercept200ResponseSchema['~standard'] },
})

export const getLinearregslopeHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesLinearRegSlope200ResponseSchema['~standard'] },
})

export const getLnHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesLn200ResponseSchema['~standard'] },
})

export const getLog10Handler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesLog10200ResponseSchema['~standard'] },
})

export const getLogoHandler = defineHandler({
  query: {
    '~standard': type({
      symbol: 'string',
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetLogo200ResponseSchema['~standard'] },
})

export const getMaHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'ma_type?': MaTypeEnumSchema,
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesMa200ResponseSchema['~standard'] },
})

export const getMacdHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'fast_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'slow_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'signal_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesMacd200ResponseSchema['~standard'] },
})

export const getMacdSlopeHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'fast_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'slow_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'signal_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesMacdSlope200ResponseSchema['~standard'] },
})

export const getMacdextHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'fast_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fast_ma_type?': MaTypeEnumSchema,
      'slow_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'slow_ma_type?': MaTypeEnumSchema,
      'signal_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'signal_ma_type?': MaTypeEnumSchema,
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesMacdExt200ResponseSchema['~standard'] },
})

export const getMamaHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'fast_limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'slow_limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesMama200ResponseSchema['~standard'] },
})

export const getMarketCapHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GetMarketCap200ResponseSchema['~standard'] },
})

export const getMarketMoversMarketHandler = defineHandler({
  param: { '~standard': type({ market: MarketEnumSchema })['~standard'] },
  query: {
    '~standard': type({
      'direction?': DirectionEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 50n || ctx.mustBe('at most 50')),
      'country?': 'string',
      'price_greater_than?': 'string',
      'dp?': 'string',
    })['~standard'],
  },
  response: { '~standard': MarketMoversResponseBodySchema['~standard'] },
})

export const getMarketStateHandler = defineHandler({
  query: {
    '~standard': type({ 'exchange?': 'string', 'code?': 'string', 'country?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type(MarketStateResponseItemSchema).array()['~standard'] },
})

export const getMaxHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesMax200ResponseSchema['~standard'] },
})

export const getMaxindexHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesMaxIndex200ResponseSchema['~standard'] },
})

export const getMcginleyDynamicHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesMcGinleyDynamic200ResponseSchema['~standard'] },
})

export const getMedpriceHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesMedPrice200ResponseSchema['~standard'] },
})

export const getMfiHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesMfi200ResponseSchema['~standard'] },
})

export const getMidpointHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesMidPoint200ResponseSchema['~standard'] },
})

export const getMidpriceHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesMidPrice200ResponseSchema['~standard'] },
})

export const getMinHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesMin200ResponseSchema['~standard'] },
})

export const getMinindexHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesMinIndex200ResponseSchema['~standard'] },
})

export const getMinmaxHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesMinMax200ResponseSchema['~standard'] },
})

export const getMinmaxindexHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesMinMaxIndex200ResponseSchema['~standard'] },
})

export const getMinusDiHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesMinusDI200ResponseSchema['~standard'] },
})

export const getMinusDmHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesMinusDM200ResponseSchema['~standard'] },
})

export const getMomHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesMom200ResponseSchema['~standard'] },
})

export const getMoneyMarketFundsListHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'format?': FormatMoneyMarketFundsListEnumSchema,
      'delimiter?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GetMoneyMarketFundsList200ResponseSchema['~standard'] },
})

export const getMoneyMarketFundsWorldHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GetMoneyMarketFundsWorld200ResponseSchema['~standard'] },
})

export const getMultHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type_1?': SeriesTypeEnumSchema,
      'series_type_2?': SeriesTypeEnumSchema,
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesMult200ResponseSchema['~standard'] },
})

export const getMutualFundsFamilyHandler = defineHandler({
  query: { '~standard': type({ 'fund_family?': 'string', 'country?': 'string' })['~standard'] },
  response: { '~standard': GetMutualFundsFamily200ResponseSchema['~standard'] },
})

export const getMutualFundsListHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'cik?': 'string',
      'country?': 'string',
      'fund_family?': 'string',
      'fund_type?': 'string',
      'performance_rating?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'risk_rating?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GetMutualFundsList200ResponseSchema['~standard'] },
})

export const getMutualFundsTypeHandler = defineHandler({
  query: { '~standard': type({ 'fund_type?': 'string', 'country?': 'string' })['~standard'] },
  response: { '~standard': GetMutualFundsType200ResponseSchema['~standard'] },
})

export const getMutualFundsWorldHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'country?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GetMutualFundsWorld200ResponseSchema['~standard'] },
})

export const getMutualFundsWorldCompositionHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'country?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GetMutualFundsWorldComposition200ResponseSchema['~standard'] },
})

export const getMutualFundsWorldPerformanceHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'country?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GetMutualFundsWorldPerformance200ResponseSchema['~standard'] },
})

export const getMutualFundsWorldPurchaseInfoHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'country?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GetMutualFundsWorldPurchaseInfo200ResponseSchema['~standard'] },
})

export const getMutualFundsWorldRatingsHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'country?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GetMutualFundsWorldRatings200ResponseSchema['~standard'] },
})

export const getMutualFundsWorldRiskHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'country?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GetMutualFundsWorldRisk200ResponseSchema['~standard'] },
})

export const getMutualFundsWorldSummaryHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'country?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GetMutualFundsWorldSummary200ResponseSchema['~standard'] },
})

export const getMutualFundsWorldSustainabilityHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'country?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GetMutualFundsWorldSustainability200ResponseSchema['~standard'] },
})

export const getNatrHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesNatr200ResponseSchema['~standard'] },
})

export const getObvHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesObv200ResponseSchema['~standard'] },
})

export const getPercentBHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'sd?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'ma_type?': MaTypeEnumSchema,
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesPercentB200ResponseSchema['~standard'] },
})

export const getPivotPointsHlHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesPivotPointsHL200ResponseSchema['~standard'] },
})

export const getPlusDiHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesPlusDI200ResponseSchema['~standard'] },
})

export const getPlusDmHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesPlusDM200ResponseSchema['~standard'] },
})

export const getPpoHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'fast_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'slow_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'ma_type?': MaTypeEnumSchema,
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesPpo200ResponseSchema['~standard'] },
})

export const getPressReleasesHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'exchange?': 'string',
      'mic_code?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'timezone?': 'string',
      'language?': 'string',
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': PressReleasesListParameters200ResponseSchema['~standard'] },
})

export const getPriceHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GetPrice200ResponseSchema['~standard'] },
})

export const getPriceTargetHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'country?': 'string',
      'exchange?': 'string',
      'mic_code?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetPriceTarget200ResponseSchema['~standard'] },
})

export const getProfileHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetProfile200ResponseSchema['~standard'] },
})

export const getQuoteHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'interval?': IntervalEnumSchema,
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'volume_time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'type?': TypeEnumSchema,
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'eod?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'rolling_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'timezone?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetQuote200ResponseSchema['~standard'] },
})

export const getRecommendationsHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'country?': 'string',
      'exchange?': 'string',
      'mic_code?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetRecommendations200ResponseSchema['~standard'] },
})

export const getRevenueEstimateHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'country?': 'string',
      'exchange?': 'string',
      'mic_code?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GetRevenueEstimate200ResponseSchema['~standard'] },
})

export const getRocHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesRoc200ResponseSchema['~standard'] },
})

export const getRocpHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesRocp200ResponseSchema['~standard'] },
})

export const getRocrHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesRocr200ResponseSchema['~standard'] },
})

export const getRocr100Handler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesRocr100200ResponseSchema['~standard'] },
})

export const getRsiHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesRsi200ResponseSchema['~standard'] },
})

export const getRvolHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesRvol200ResponseSchema['~standard'] },
})

export const getSanctionsSourceHandler = defineHandler({
  param: { '~standard': type({ source: SourceEnumSchema })['~standard'] },
  response: { '~standard': GetSourceSanctionedEntities200ResponseSchema['~standard'] },
})

export const getSarHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'acceleration?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'maximum?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesSar200ResponseSchema['~standard'] },
})

export const getSarextHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'start_value?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'offset_on_reverse?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'acceleration_limit_long?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'acceleration_long?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'acceleration_max_long?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'acceleration_limit_short?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'acceleration_short?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'acceleration_max_short?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesSarExt200ResponseSchema['~standard'] },
})

export const getSmaHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesSma200ResponseSchema['~standard'] },
})

export const getSplitsHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'range?': RangeSplitsEnumSchema,
      'start_date?': 'string',
      'end_date?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetSplits200ResponseSchema['~standard'] },
})

export const getSplitsCalendarHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'page?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(SplitsCalendarResponseItemSchema).array()['~standard'] },
})

export const getSqrtHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesSqrt200ResponseSchema['~standard'] },
})

export const getStatisticsHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetStatistics200ResponseSchema['~standard'] },
})

export const getStddevHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'sd?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesStdDev200ResponseSchema['~standard'] },
})

export const getStochHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'fast_k_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'slow_k_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'slow_d_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'slow_kma_type?': MaTypeEnumSchema,
      'slow_dma_type?': MaTypeEnumSchema,
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesStoch200ResponseSchema['~standard'] },
})

export const getStochfHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'fast_k_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fast_d_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fast_dma_type?': MaTypeEnumSchema,
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesStochF200ResponseSchema['~standard'] },
})

export const getStochrsiHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeStochrsiEnumSchema,
      'rsi_length?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'stoch_length?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'k_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'slow_kma_type?': 'string',
      'd_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'slow_dma_type?': 'string',
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesStochRsi200ResponseSchema['~standard'] },
})

export const getStocksHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'cik?': 'string',
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'show_plan?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_delisted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GetStocks200ResponseSchema['~standard'] },
})

export const getSubHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type_1?': SeriesTypeEnumSchema,
      'series_type_2?': SeriesTypeEnumSchema,
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesSub200ResponseSchema['~standard'] },
})

export const getSumHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesSum200ResponseSchema['~standard'] },
})

export const getSupertrendHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'multiplier?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesSuperTrend200ResponseSchema['~standard'] },
})

export const getSupertrendHeikinashicandlesHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'multiplier?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseSchema['~standard'] },
})

export const getSymbolSearchHandler = defineHandler({
  query: {
    '~standard': type({
      symbol: 'string',
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 120n || ctx.mustBe('at most 120')),
      'show_plan?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetSymbolSearch200ResponseSchema['~standard'] },
})

export const getT3maHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'v_factor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesT3ma200ResponseSchema['~standard'] },
})

export const getTaxInfoHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      'exchange?': 'string',
      'mic_code?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetTaxInfo200ResponseSchema['~standard'] },
})

export const getTechnicalIndicatorsHandler = defineHandler({
  response: { '~standard': GetTechnicalIndicators200ResponseSchema['~standard'] },
})

export const getTemaHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesTema200ResponseSchema['~standard'] },
})

export const getTimeSeriesHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
    })['~standard'],
  },
  response: { '~standard': GetTimeSeries200ResponseSchema['~standard'] },
})

export const getTimeSeriesCrossHandler = defineHandler({
  query: {
    '~standard': type({
      base: 'string',
      'base_type?': 'string',
      'base_exchange?': 'string',
      'base_mic_code?': 'string',
      quote: 'string',
      'quote_type?': 'string',
      'quote_exchange?': 'string',
      'quote_mic_code?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'start_date?': 'string',
      'end_date?': 'string',
      'adjust?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'timezone?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesCross200ResponseSchema['~standard'] },
})

export const getTrangeHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesTRange200ResponseSchema['~standard'] },
})

export const getTrimaHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesTrima200ResponseSchema['~standard'] },
})

export const getTsfHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesTsf200ResponseSchema['~standard'] },
})

export const getTyppriceHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesTypPrice200ResponseSchema['~standard'] },
})

export const getUltoscHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'time_period_1?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'time_period_2?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'time_period_3?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesUltOsc200ResponseSchema['~standard'] },
})

export const getVarHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesVar200ResponseSchema['~standard'] },
})

export const getVwapHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'sd_time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'sd?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesVwap200ResponseSchema['~standard'] },
})

export const getWclpriceHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesWclPrice200ResponseSchema['~standard'] },
})

export const getWillrHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesWillR200ResponseSchema['~standard'] },
})

export const getWmaHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': 'string',
      'isin?': 'string',
      'figi?': 'string',
      'cusip?': 'string',
      interval: IntervalEnumSchema,
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'type?': TypeEnumSchema,
      'timezone?': 'string',
      'start_date?': 'string',
      'end_date?': 'string',
      'date?': 'string',
      'order?': OrderEnumSchema,
      'prepost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'previous_close?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adjust?': AdjustEnumSchema,
      'series_type?': SeriesTypeEnumSchema,
      'time_period?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'include_ohlc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesWma200ResponseSchema['~standard'] },
})
