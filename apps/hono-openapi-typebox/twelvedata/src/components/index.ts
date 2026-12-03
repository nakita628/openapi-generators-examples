import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const ApiBadRequestErrorResponseBodySchema = Type.Object(
  {
    code: Type.Integer({ description: 'Error code', examples: [400] }),
    message: Type.String({ description: 'Error message', examples: ['Invalid request'] }),
    status: Type.String({ description: 'Error status', examples: ['error'] }),
  },
  { ref: 'ApiBadRequestErrorResponseBody' },
)

export type ApiBadRequestErrorResponseBody = Static<typeof ApiBadRequestErrorResponseBodySchema>

export const ApiForbiddenErrorResponseBodySchema = Type.Object(
  {
    code: Type.Integer({ description: 'Error code', examples: [403] }),
    message: Type.String({
      description: 'Error message',
      examples: ['API key lacks permissions for the requested resource'],
    }),
    status: Type.String({ description: 'Error status', examples: ['error'] }),
  },
  { ref: 'ApiForbiddenErrorResponseBody' },
)

export type ApiForbiddenErrorResponseBody = Static<typeof ApiForbiddenErrorResponseBodySchema>

export const ApiInternalServerErrorResponseBodySchema = Type.Object(
  {
    code: Type.Integer({ description: 'Error code', examples: [500] }),
    message: Type.String({ description: 'Error message', examples: ['Internal server error'] }),
    status: Type.String({ description: 'Error status', examples: ['error'] }),
  },
  { ref: 'ApiInternalServerErrorResponseBody' },
)

export type ApiInternalServerErrorResponseBody = Static<
  typeof ApiInternalServerErrorResponseBodySchema
>

export const ApiNotFoundErrorResponseBodySchema = Type.Object(
  {
    code: Type.Integer({ description: 'Error code', examples: [404] }),
    message: Type.String({
      description: 'Error message',
      examples: ['symbol or figi parameter is missing or invalid'],
    }),
    status: Type.String({ description: 'Error status', examples: ['error'] }),
  },
  { ref: 'ApiNotFoundErrorResponseBody' },
)

export type ApiNotFoundErrorResponseBody = Static<typeof ApiNotFoundErrorResponseBodySchema>

export const ApiParameterTooLongErrorResponseBodySchema = Type.Object(
  {
    code: Type.Integer({ description: 'Error code', examples: [414] }),
    message: Type.String({
      description: 'Error message',
      examples: ['Input parameter array exceeds the allowed length'],
    }),
    status: Type.String({ description: 'Error status', examples: ['error'] }),
  },
  { ref: 'ApiParameterTooLongErrorResponseBody' },
)

export type ApiParameterTooLongErrorResponseBody = Static<
  typeof ApiParameterTooLongErrorResponseBodySchema
>

export const ApiTooManyRequestsErrorResponseBodySchema = Type.Object(
  {
    code: Type.Integer({ description: 'Error code', examples: [429] }),
    message: Type.String({
      description: 'Error message',
      examples: [
        'You have run out of API credits for the current minute. 1000 API credits were used, with the current limit being 987. Wait for the next minute or consider upgrading your plan at https://twelvedata.com/pricing',
      ],
    }),
    status: Type.String({ description: 'Error status', examples: ['error'] }),
  },
  { ref: 'ApiTooManyRequestsErrorResponseBody' },
)

export type ApiTooManyRequestsErrorResponseBody = Static<
  typeof ApiTooManyRequestsErrorResponseBodySchema
>

export const ApiUnauthorizedErrorResponseBodySchema = Type.Object(
  {
    code: Type.Integer({ description: 'Error code', examples: [401] }),
    message: Type.String({
      description: 'Error message',
      examples: ['apikey parameter is incorrect or not specified'],
    }),
    status: Type.String({ description: 'Error status', examples: ['error'] }),
  },
  { ref: 'ApiUnauthorizedErrorResponseBody' },
)

export type ApiUnauthorizedErrorResponseBody = Static<typeof ApiUnauthorizedErrorResponseBodySchema>

export const AssetsInfoCurrentAssetsReceivablesSchema = Type.Object(
  {
    total_receivables: Type.Optional(
      Type.Number({ description: 'Total receivables', examples: [60985000000] }),
    ),
    accounts_receivable: Type.Optional(
      Type.Number({ description: 'Accounts receivable', examples: [29508000000] }),
    ),
    gross_accounts_receivable: Type.Optional(
      Type.Number({ description: 'Gross accounts receivable', examples: [29508000000] }),
    ),
    allowance_for_doubtful_accounts_receivable: Type.Optional(
      Type.Number({
        description: 'Allowance for doubtful accounts receivable',
        examples: [29508000000],
      }),
    ),
    receivables_adjustments_allowances: Type.Optional(
      Type.Number({ description: 'Receivables adjustments allowances', examples: [29508000000] }),
    ),
    other_receivables: Type.Optional(
      Type.Number({ description: 'Other receivables', examples: [31477000000] }),
    ),
    due_from_related_parties_current: Type.Optional(
      Type.Number({ description: 'Due from related parties current', examples: [31477000000] }),
    ),
    taxes_receivable: Type.Optional(
      Type.Number({ description: 'Taxes receivable', examples: [31477000000] }),
    ),
    accrued_interest_receivable: Type.Optional(
      Type.Number({ description: 'Accrued interest receivable', examples: [31477000000] }),
    ),
    notes_receivable: Type.Optional(
      Type.Number({ description: 'Notes receivable', examples: [31477000000] }),
    ),
    loans_receivable: Type.Optional(
      Type.Number({ description: 'Loans receivable', examples: [31477000000] }),
    ),
  },
  { ref: 'AssetsInfo_current_assets_receivables', description: 'Receivables information' },
)

export type AssetsInfoCurrentAssetsReceivables = Static<
  typeof AssetsInfoCurrentAssetsReceivablesSchema
>

export const AssetsInfoCurrentAssetsInventorySchema = Type.Object(
  {
    total_inventory: Type.Optional(
      Type.Number({ description: 'Total inventory', examples: [6331000000] }),
    ),
    inventories_adjustments_allowances: Type.Optional(
      Type.Number({ description: 'Inventories adjustments allowances', examples: [6331000000] }),
    ),
    other_inventories: Type.Optional(
      Type.Number({ description: 'Other inventories', examples: [6331000000] }),
    ),
    finished_goods: Type.Optional(
      Type.Number({ description: 'Finished goods', examples: [6331000000] }),
    ),
    work_in_process: Type.Optional(
      Type.Number({ description: 'Work in process', examples: [6331000000] }),
    ),
    raw_materials: Type.Optional(
      Type.Number({ description: 'Raw materials', examples: [6331000000] }),
    ),
  },
  { ref: 'AssetsInfo_current_assets_inventory', description: 'Inventory information' },
)

export type AssetsInfoCurrentAssetsInventory = Static<typeof AssetsInfoCurrentAssetsInventorySchema>

export const AssetsInfoCurrentAssetsSchema = Type.Object(
  {
    total_current_assets: Type.Optional(
      Type.Number({ description: 'Total current assets', examples: [143566000000] }),
    ),
    cash_cash_equivalents_and_short_term_investments: Type.Optional(
      Type.Number({
        description: 'Cash cash equivalents and short term investments',
        examples: [61555000000],
      }),
    ),
    cash_and_cash_equivalents: Type.Optional(
      Type.Number({ description: 'Cash and cash equivalents', examples: [29965000000] }),
    ),
    cash_equivalents: Type.Optional(
      Type.Number({ description: 'Cash equivalents', examples: [1606000000] }),
    ),
    cash_financial: Type.Optional(
      Type.Number({ description: 'Cash financial', examples: [28359000000] }),
    ),
    other_short_term_investments: Type.Optional(
      Type.Number({ description: 'Other short term investments', examples: [31590000000] }),
    ),
    restricted_cash: Type.Optional(
      Type.Number({ description: 'Restricted cash', examples: [31590000000] }),
    ),
    receivables: Type.Optional(AssetsInfoCurrentAssetsReceivablesSchema),
    inventory: Type.Optional(AssetsInfoCurrentAssetsInventorySchema),
    prepaid_assets: Type.Optional(
      Type.Number({ description: 'Prepaid assets', examples: [14695000000] }),
    ),
    current_deferred_assets: Type.Optional(
      Type.Number({ description: 'Current deferred assets', examples: [14695000000] }),
    ),
    current_deferred_taxes_assets: Type.Optional(
      Type.Number({ description: 'Current deferred taxes assets', examples: [14695000000] }),
    ),
    assets_held_for_sale_current: Type.Optional(
      Type.Number({ description: 'Assets held for sale current', examples: [14695000000] }),
    ),
    hedging_assets_current: Type.Optional(
      Type.Number({ description: 'Hedging assets current', examples: [14695000000] }),
    ),
    other_current_assets: Type.Optional(
      Type.Number({ description: 'Other current assets', examples: [14695000000] }),
    ),
  },
  { ref: 'AssetsInfo_current_assets', description: 'Current assets information' },
)

export type AssetsInfoCurrentAssets = Static<typeof AssetsInfoCurrentAssetsSchema>

export const AssetsInfoNonCurrentAssetsGoodwillAndOtherIntangibleAssetsSchema = Type.Object(
  {
    goodwill: Type.Optional(Type.Number({ description: 'Goodwill', examples: [100544000000] })),
    other_intangible_assets: Type.Optional(
      Type.Number({ description: 'Other intangible assets', examples: [100544000000] }),
    ),
    total_goodwill_and_intangible_assets: Type.Optional(
      Type.Number({
        description: 'Total goodwill and intangible assets',
        examples: [100544000000],
      }),
    ),
  },
  {
    ref: 'AssetsInfo_non_current_assets_goodwill_and_other_intangible_assets',
    description: 'Goodwill and other intangible assets information',
  },
)

export type AssetsInfoNonCurrentAssetsGoodwillAndOtherIntangibleAssets = Static<
  typeof AssetsInfoNonCurrentAssetsGoodwillAndOtherIntangibleAssetsSchema
>

export const AssetsInfoNonCurrentAssetsSchema = Type.Object(
  {
    total_non_current_assets: Type.Optional(
      Type.Number({ description: 'Total non current assets', examples: [209017000000] }),
    ),
    financial_assets: Type.Optional(
      Type.Number({ description: 'Financial assets', examples: [209017000000] }),
    ),
    investments_and_advances: Type.Optional(
      Type.Number({ description: 'Investments and advances', examples: [100544000000] }),
    ),
    other_investments: Type.Optional(
      Type.Number({ description: 'Other investments', examples: [100544000000] }),
    ),
    investment_in_financial_assets: Type.Optional(
      Type.Number({ description: 'Investment in financial assets', examples: [100544000000] }),
    ),
    held_to_maturity_securities: Type.Optional(
      Type.Number({ description: 'Held to maturity securities', examples: [100544000000] }),
    ),
    available_for_sale_securities: Type.Optional(
      Type.Number({ description: 'Available for sale securities', examples: [100544000000] }),
    ),
    financial_assets_designated_as_fair_value_through_profit_or_loss_total: Type.Optional(
      Type.Number({
        description: 'Financial assets designated as fair value through profit or loss total',
        examples: [100544000000],
      }),
    ),
    trading_securities: Type.Optional(
      Type.Number({ description: 'Trading securities', examples: [100544000000] }),
    ),
    long_term_equity_investment: Type.Optional(
      Type.Number({ description: 'Long term equity investment', examples: [100544000000] }),
    ),
    investments_in_joint_ventures_at_cost: Type.Optional(
      Type.Number({
        description: 'Investments in joint ventures at cost',
        examples: [100544000000],
      }),
    ),
    investments_in_other_ventures_under_equity_method: Type.Optional(
      Type.Number({
        description: 'Investments in other ventures under equity method',
        examples: [100544000000],
      }),
    ),
    investments_in_associates_at_cost: Type.Optional(
      Type.Number({ description: 'Investments in associates at cost', examples: [100544000000] }),
    ),
    investments_in_subsidiaries_at_cost: Type.Optional(
      Type.Number({ description: 'Investments in subsidiaries at cost', examples: [100544000000] }),
    ),
    investment_properties: Type.Optional(
      Type.Number({ description: 'Investment properties', examples: [100544000000] }),
    ),
    goodwill_and_other_intangible_assets: Type.Optional(
      AssetsInfoNonCurrentAssetsGoodwillAndOtherIntangibleAssetsSchema,
    ),
    net_ppe: Type.Optional(Type.Number({ description: 'Net ppe', examples: [54376000000] })),
    gross_ppe: Type.Optional(Type.Number({ description: 'Gross ppe', examples: [125260000000] })),
    accumulated_depreciation: Type.Optional(
      Type.Number({ description: 'Accumulated depreciation', examples: [-70884000000] }),
    ),
    leases: Type.Optional(Type.Number({ description: 'Leases', examples: [12839000000] })),
    construction_in_progress: Type.Optional(
      Type.Number({ description: 'Construction in progress', examples: [12839000000] }),
    ),
    other_properties: Type.Optional(
      Type.Number({ description: 'Other properties', examples: [10661000000] }),
    ),
    machinery_furniture_equipment: Type.Optional(
      Type.Number({ description: 'Machinery furniture equipment', examples: [78314000000] }),
    ),
    buildings_and_improvements: Type.Optional(
      Type.Number({ description: 'Buildings and improvements', examples: [12839000000] }),
    ),
    land_and_improvements: Type.Optional(
      Type.Number({ description: 'Land and improvements', examples: [23446000000] }),
    ),
    properties: Type.Optional(Type.Number({ description: 'Properties', examples: [0] })),
    non_current_accounts_receivable: Type.Optional(
      Type.Number({ description: 'Non current accounts receivable', examples: [12839000000] }),
    ),
    non_current_note_receivables: Type.Optional(
      Type.Number({ description: 'Non current note receivables', examples: [12839000000] }),
    ),
    due_from_related_parties_non_current: Type.Optional(
      Type.Number({ description: 'Due from related parties non current', examples: [12839000000] }),
    ),
    non_current_prepaid_assets: Type.Optional(
      Type.Number({ description: 'Non current prepaid assets', examples: [12839000000] }),
    ),
    non_current_deferred_assets: Type.Optional(
      Type.Number({ description: 'Non current deferred assets', examples: [17852000000] }),
    ),
    non_current_deferred_taxes_assets: Type.Optional(
      Type.Number({ description: 'Non current deferred taxes assets', examples: [17852000000] }),
    ),
    defined_pension_benefit: Type.Optional(
      Type.Number({ description: 'Defined pension benefit', examples: [12839000000] }),
    ),
    other_non_current_assets: Type.Optional(
      Type.Number({ description: 'Other non current assets', examples: [36245000000] }),
    ),
  },
  { ref: 'AssetsInfo_non_current_assets', description: 'Non-current assets information' },
)

export type AssetsInfoNonCurrentAssets = Static<typeof AssetsInfoNonCurrentAssetsSchema>

export const AssetsInfoLiabilitiesCurrentLiabilitiesPayablesAndAccruedExpensesSchema = Type.Object(
  {
    total_payables_and_accrued_expenses: Type.Optional(
      Type.Number({ description: 'Total payables and accrued expenses', examples: [71430000000] }),
    ),
    accounts_payable: Type.Optional(
      Type.Number({ description: 'Accounts payable', examples: [62611000000] }),
    ),
    current_accrued_expenses: Type.Optional(
      Type.Number({ description: 'Current accrued expenses', examples: [9822000000] }),
    ),
    interest_payable: Type.Optional(
      Type.Number({ description: 'Interest payable', examples: [9822000000] }),
    ),
    payables: Type.Optional(Type.Number({ description: 'Payables', examples: [71430000000] })),
    other_payable: Type.Optional(
      Type.Number({ description: 'Other payable', examples: [9822000000] }),
    ),
    due_to_related_parties_current: Type.Optional(
      Type.Number({ description: 'Due to related parties current', examples: [9822000000] }),
    ),
    dividends_payable: Type.Optional(
      Type.Number({ description: 'Dividends payable', examples: [9822000000] }),
    ),
    total_tax_payable: Type.Optional(
      Type.Number({ description: 'Total tax payable', examples: [8819000000] }),
    ),
    income_tax_payable: Type.Optional(
      Type.Number({ description: 'Income tax payable', examples: [8819000000] }),
    ),
  },
  {
    ref: 'AssetsInfo_liabilities_current_liabilities_payables_and_accrued_expenses',
    description: 'Payables and accrued expenses information',
  },
)

export type AssetsInfoLiabilitiesCurrentLiabilitiesPayablesAndAccruedExpenses = Static<
  typeof AssetsInfoLiabilitiesCurrentLiabilitiesPayablesAndAccruedExpensesSchema
>

export const AssetsInfoLiabilitiesCurrentLiabilitiesSchema = Type.Object(
  {
    total_current_liabilities: Type.Optional(
      Type.Number({ description: 'Total current liabilities', examples: [145308000000] }),
    ),
    current_debt_and_capital_lease_obligation: Type.Optional(
      Type.Number({
        description: 'Current debt and capital lease obligation',
        examples: [17382000000],
      }),
    ),
    current_debt: Type.Optional(
      Type.Number({ description: 'Current debt', examples: [15807000000] }),
    ),
    current_capital_lease_obligation: Type.Optional(
      Type.Number({ description: 'Current capital lease obligation', examples: [1575000000] }),
    ),
    other_current_borrowings: Type.Optional(
      Type.Number({ description: 'Other current borrowings', examples: [9822000000] }),
    ),
    line_of_credit: Type.Optional(
      Type.Number({ description: 'Line of credit', examples: [9822000000] }),
    ),
    commercial_paper: Type.Optional(
      Type.Number({ description: 'Commercial paper', examples: [5985000000] }),
    ),
    current_notes_payable: Type.Optional(
      Type.Number({ description: 'Current notes payable', examples: [9822000000] }),
    ),
    current_provisions: Type.Optional(
      Type.Number({ description: 'Current provisions', examples: [9822000000] }),
    ),
    payables_and_accrued_expenses: Type.Optional(
      AssetsInfoLiabilitiesCurrentLiabilitiesPayablesAndAccruedExpensesSchema,
    ),
    pension_and_other_post_retirement_benefit_plans_current: Type.Optional(
      Type.Number({
        description: 'Pension and other post retirement benefit plans current',
        examples: [8061000000],
      }),
    ),
    employee_benefits: Type.Optional(
      Type.Number({ description: 'Employee benefits', examples: [8061000000] }),
    ),
    current_deferred_liabilities: Type.Optional(
      Type.Number({ description: 'Current deferred liabilities', examples: [8061000000] }),
    ),
    current_deferred_revenue: Type.Optional(
      Type.Number({ description: 'Current deferred revenue', examples: [8061000000] }),
    ),
    current_deferred_taxes_liabilities: Type.Optional(
      Type.Number({ description: 'Current deferred taxes liabilities', examples: [8061000000] }),
    ),
    other_current_liabilities: Type.Optional(
      Type.Number({ description: 'Other current liabilities', examples: [48435000000] }),
    ),
    liabilities_held_for_sale_non_current: Type.Optional(
      Type.Number({
        description: 'Liabilities held for sale non current',
        examples: [48435000000],
      }),
    ),
  },
  {
    ref: 'AssetsInfo_liabilities_current_liabilities',
    description: 'Current liabilities information',
  },
)

export type AssetsInfoLiabilitiesCurrentLiabilities = Static<
  typeof AssetsInfoLiabilitiesCurrentLiabilitiesSchema
>

export const AssetsInfoLiabilitiesNonCurrentLiabilitiesLongTermDebtAndCapitalLeaseObligationSchema =
  Type.Object(
    {
      total_long_term_debt_and_capital_lease_obligation: Type.Optional(
        Type.Number({
          description: 'Total long term debt and capital lease obligation',
          examples: [106548000000],
        }),
      ),
      long_term_debt: Type.Optional(
        Type.Number({ description: 'Long term debt', examples: [95281000000] }),
      ),
      long_term_capital_lease_obligation: Type.Optional(
        Type.Number({ description: 'Long term capital lease obligation', examples: [11267000000] }),
      ),
    },
    {
      ref: 'AssetsInfo_liabilities_non_current_liabilities_long_term_debt_and_capital_lease_obligation',
      description: 'Long term debt and capital lease obligation information',
    },
  )

export type AssetsInfoLiabilitiesNonCurrentLiabilitiesLongTermDebtAndCapitalLeaseObligation =
  Static<
    typeof AssetsInfoLiabilitiesNonCurrentLiabilitiesLongTermDebtAndCapitalLeaseObligationSchema
  >

export const AssetsInfoLiabilitiesNonCurrentLiabilitiesSchema = Type.Object(
  {
    total_non_current_liabilities_net_minority_interest: Type.Optional(
      Type.Number({
        description: 'Total non current liabilities net minority interest',
        examples: [145129000000],
      }),
    ),
    long_term_debt_and_capital_lease_obligation: Type.Optional(
      AssetsInfoLiabilitiesNonCurrentLiabilitiesLongTermDebtAndCapitalLeaseObligationSchema,
    ),
    long_term_provisions: Type.Optional(
      Type.Number({ description: 'Long term provisions', examples: [15457000000] }),
    ),
    non_current_pension_and_other_postretirement_benefit_plans: Type.Optional(
      Type.Number({
        description: 'Non current pension and other postretirement benefit plans',
        examples: [15457000000],
      }),
    ),
    non_current_accrued_expenses: Type.Optional(
      Type.Number({ description: 'Non current accrued expenses', examples: [15457000000] }),
    ),
    due_to_related_parties_non_current: Type.Optional(
      Type.Number({ description: 'Due to related parties non current', examples: [15457000000] }),
    ),
    trade_and_other_payables_non_current: Type.Optional(
      Type.Number({ description: 'Trade and other payables non current', examples: [15457000000] }),
    ),
    non_current_deferred_liabilities: Type.Optional(
      Type.Number({ description: 'Non current deferred liabilities', examples: [15457000000] }),
    ),
    non_current_deferred_revenue: Type.Optional(
      Type.Number({ description: 'Non current deferred revenue', examples: [15457000000] }),
    ),
    non_current_deferred_taxes_liabilities: Type.Optional(
      Type.Number({
        description: 'Non current deferred taxes liabilities',
        examples: [15457000000],
      }),
    ),
    other_non_current_liabilities: Type.Optional(
      Type.Number({ description: 'Other non current liabilities', examples: [23124000000] }),
    ),
    preferred_securities_outside_stock_equity: Type.Optional(
      Type.Number({
        description: 'Preferred securities outside stock equity',
        examples: [15457000000],
      }),
    ),
    derivative_product_liabilities: Type.Optional(
      Type.Number({ description: 'Derivative product liabilities', examples: [15457000000] }),
    ),
    capital_lease_obligations: Type.Optional(
      Type.Number({ description: 'Capital lease obligations', examples: [12842000000] }),
    ),
    restricted_common_stock: Type.Optional(
      Type.Number({ description: 'Restricted common stock', examples: [12842000000] }),
    ),
  },
  {
    ref: 'AssetsInfo_liabilities_non_current_liabilities',
    description: 'Non-current liabilities information',
  },
)

export type AssetsInfoLiabilitiesNonCurrentLiabilities = Static<
  typeof AssetsInfoLiabilitiesNonCurrentLiabilitiesSchema
>

export const EquityInfoCapitalStockSchema = Type.Object(
  {
    common_stock: Type.Optional(
      Type.Number({ description: 'Common stock', examples: [73812000000] }),
    ),
    preferred_stock: Type.Optional(
      Type.Number({ description: 'Preferred stock', examples: [73812000000] }),
    ),
    total_partnership_capital: Type.Optional(
      Type.Number({ description: 'Total partnership capital', examples: [73812000000] }),
    ),
    general_partnership_capital: Type.Optional(
      Type.Number({ description: 'General partnership capital', examples: [73812000000] }),
    ),
    limited_partnership_capital: Type.Optional(
      Type.Number({ description: 'Limited partnership capital', examples: [73812000000] }),
    ),
    capital_stock: Type.Optional(
      Type.Number({ description: 'Capital stock', examples: [73812000000] }),
    ),
    other_capital_stock: Type.Optional(
      Type.Number({ description: 'Other capital stock', examples: [73812000000] }),
    ),
    additional_paid_in_capital: Type.Optional(
      Type.Number({ description: 'Additional paid in capital', examples: [73812000000] }),
    ),
    retained_earnings: Type.Optional(
      Type.Number({ description: 'Retained earnings', examples: [-214000000] }),
    ),
    treasury_stock: Type.Optional(
      Type.Number({ description: 'Treasury stock', examples: [73812000000] }),
    ),
    treasury_shares_number: Type.Optional(
      Type.Number({ description: 'Treasury shares number', examples: [0] }),
    ),
    ordinary_shares_number: Type.Optional(
      Type.Number({ description: 'Ordinary shares number', examples: [15550061000] }),
    ),
    preferred_shares_number: Type.Optional(
      Type.Number({ description: 'Preferred shares number', examples: [73812000000] }),
    ),
    share_issued: Type.Optional(
      Type.Number({ description: 'Share issued', examples: [15550061000] }),
    ),
  },
  { ref: 'EquityInfo_capital_stock', description: 'Capital stock information' },
)

export type EquityInfoCapitalStock = Static<typeof EquityInfoCapitalStockSchema>

export const EquityInfoEquityAdjustmentsSchema = Type.Object(
  {
    gains_losses_not_affecting_retained_earnings: Type.Optional(
      Type.Number({
        description: 'Gains losses not affecting retained earnings',
        examples: [-11452000000],
      }),
    ),
    other_equity_adjustments: Type.Optional(
      Type.Number({ description: 'Other equity adjustments', examples: [-11452000000] }),
    ),
    fixed_assets_revaluation_reserve: Type.Optional(
      Type.Number({ description: 'Fixed assets revaluation reserve', examples: [11452000000] }),
    ),
    foreign_currency_translation_adjustments: Type.Optional(
      Type.Number({
        description: 'Foreign currency translation adjustments',
        examples: [11452000000],
      }),
    ),
    minimum_pension_liabilities: Type.Optional(
      Type.Number({ description: 'Minimum pension liabilities', examples: [11452000000] }),
    ),
    unrealized_gain_loss: Type.Optional(
      Type.Number({ description: 'Unrealized gain loss', examples: [11452000000] }),
    ),
  },
  { ref: 'EquityInfo_equity_adjustments', description: 'Equity adjustments information' },
)

export type EquityInfoEquityAdjustments = Static<typeof EquityInfoEquityAdjustmentsSchema>

export const EquityInfoSchema = Type.Object(
  {
    total_equity_gross_minority_interest: Type.Optional(
      Type.Number({ description: 'Total equity gross minority interest', examples: [62146000000] }),
    ),
    stockholders_equity: Type.Optional(
      Type.Number({ description: 'Stockholders equity', examples: [62146000000] }),
    ),
    common_stock_equity: Type.Optional(
      Type.Number({ description: 'Common stock equity', examples: [62146000000] }),
    ),
    preferred_stock_equity: Type.Optional(
      Type.Number({ description: 'Preferred stock equity', examples: [62146000000] }),
    ),
    other_equity_interest: Type.Optional(
      Type.Number({ description: 'Other equity interest', examples: [62146000000] }),
    ),
    minority_interest: Type.Optional(
      Type.Number({ description: 'Minority interest', examples: [62146000000] }),
    ),
    total_capitalization: Type.Optional(
      Type.Number({ description: 'Total capitalization', examples: [157427000000] }),
    ),
    net_tangible_assets: Type.Optional(
      Type.Number({ description: 'Net tangible assets', examples: [62146000000] }),
    ),
    tangible_book_value: Type.Optional(
      Type.Number({ description: 'Tangible book value', examples: [62146000000] }),
    ),
    invested_capital: Type.Optional(
      Type.Number({ description: 'Invested capital', examples: [173234000000] }),
    ),
    working_capital: Type.Optional(
      Type.Number({ description: 'Working capital', examples: [-1742000000] }),
    ),
    capital_stock: Type.Optional(EquityInfoCapitalStockSchema),
    equity_adjustments: Type.Optional(EquityInfoEquityAdjustmentsSchema),
    net_debt: Type.Optional(Type.Number({ description: 'Net debt', examples: [81123000000] })),
    total_debt: Type.Optional(Type.Number({ description: 'Total debt', examples: [123930000000] })),
  },
  { ref: 'EquityInfo', description: 'EquityInfo represents equity information' },
)

export type EquityInfo = Static<typeof EquityInfoSchema>

export const AssetsInfoLiabilitiesSchema = Type.Object(
  {
    total_liabilities_net_minority_interest: Type.Optional(
      Type.Number({
        description: 'Total liabilities net minority interest',
        examples: [290437000000],
      }),
    ),
    current_liabilities: Type.Optional(AssetsInfoLiabilitiesCurrentLiabilitiesSchema),
    non_current_liabilities: Type.Optional(AssetsInfoLiabilitiesNonCurrentLiabilitiesSchema),
    equity: Type.Optional(EquityInfoSchema),
  },
  { ref: 'AssetsInfo_liabilities', description: 'Liabilities information' },
)

export type AssetsInfoLiabilities = Static<typeof AssetsInfoLiabilitiesSchema>

export const AssetsInfoSchema = Type.Object(
  {
    total_assets: Type.Optional(
      Type.Number({ description: 'Total assets', examples: [352583000000] }),
    ),
    current_assets: Type.Optional(AssetsInfoCurrentAssetsSchema),
    non_current_assets: Type.Optional(AssetsInfoNonCurrentAssetsSchema),
    liabilities: Type.Optional(AssetsInfoLiabilitiesSchema),
  },
  {
    ref: 'AssetsInfo',
    description: 'AssetsInfo represents assets information in the balance sheet',
  },
)

export type AssetsInfo = Static<typeof AssetsInfoSchema>

export const BalanceSheetConsolidatedItemSchema = Type.Object(
  {
    fiscal_date: Type.String({
      description: 'Date of fiscal period ending',
      examples: ['2023-09-30'],
    }),
    assets: Type.Optional(AssetsInfoSchema),
  },
  { ref: 'BalanceSheetConsolidatedItem', description: 'Balance sheet for a specific fiscal date' },
)

export type BalanceSheetConsolidatedItem = Static<typeof BalanceSheetConsolidatedItemSchema>

export const BondsResponseItemAccessSchema = Type.Object(
  {
    global: Type.String({ description: 'Level of access to the symbol', examples: ['Basic'] }),
    plan: Type.String({
      description: 'The individual plan name for the symbol',
      examples: ['Basic'],
    }),
    plan_business: Type.String({
      description: 'The business plan name for the symbol',
      examples: ['Basic'],
    }),
  },
  {
    ref: 'BondsResponseItemAccess',
    description: 'Info on which plan symbol is available (displayed then `show_plan` is `true`)',
  },
)

export type BondsResponseItemAccess = Static<typeof BondsResponseItemAccessSchema>

export const BondResponseItemSchema = Type.Object(
  {
    symbol: Type.String({ description: 'Bond symbol', examples: ['US2Y'] }),
    name: Type.String({
      description: 'Full name of the bond',
      examples: ['US Treasury Yield 2 Years'],
    }),
    country: Type.String({
      description: 'Country where the bond is located',
      examples: ['United States'],
    }),
    currency: Type.String({
      description: 'Currency of the bond according to the ISO 4217 standard',
      examples: ['USD'],
    }),
    exchange: Type.String({ description: 'Exchange where the bond is traded', examples: ['NYSE'] }),
    mic_code: Type.String({
      description: 'Market identifier code (MIC) under ISO 10383 standard',
      examples: ['XNYS'],
    }),
    type: Type.String({ description: 'Type of the bond', examples: ['Bond'] }),
    access: Type.Optional(BondsResponseItemAccessSchema),
  },
  { ref: 'BondResponseItem', description: 'BondResponseItem represents details of a bond' },
)

export type BondResponseItem = Static<typeof BondResponseItemSchema>

export const CashFlowDataCashFlowFromOperatingActivitiesSchema = Type.Object(
  {
    net_income_from_continuing_operations: Type.Optional(
      Type.Number({
        description: 'Net income from continuing operations',
        examples: [96995000000],
      }),
    ),
    operating_cash_flow: Type.Optional(
      Type.Number({ description: 'Operating cash flow', examples: [110543000000] }),
    ),
    cash_flow_from_continuing_operating_activities: Type.Optional(
      Type.Number({
        description: 'Cash flow from continuing operating activities',
        examples: [110543000000],
      }),
    ),
    cash_from_discontinued_operating_activities: Type.Optional(
      Type.Number({
        description: 'Cash from discontinued operating activities',
        examples: [108488000000],
      }),
    ),
    cash_flow_from_discontinued_operation: Type.Optional(
      Type.Number({
        description: 'Cash flow from discontinued operation',
        examples: [108488000000],
      }),
    ),
    free_cash_flow: Type.Optional(
      Type.Number({ description: 'Free cash flow', examples: [99584000000] }),
    ),
    cash_flows_from_used_in_operating_activities_direct: Type.Optional(
      Type.Number({
        description: 'Cash flows from used in operating activities direct',
        examples: [108488000000],
      }),
    ),
    taxes_refund_paid: Type.Optional(
      Type.Number({ description: 'Taxes refund paid', examples: [108488000000] }),
    ),
    taxes_refund_paid_direct: Type.Optional(
      Type.Number({ description: 'Taxes refund paid direct', examples: [108488000000] }),
    ),
    interest_received: Type.Optional(
      Type.Number({ description: 'Interest received', examples: [108488000000] }),
    ),
    interest_received_direct: Type.Optional(
      Type.Number({ description: 'Interest received direct', examples: [108488000000] }),
    ),
    interest_paid: Type.Optional(
      Type.Number({ description: 'Interest paid', examples: [108488000000] }),
    ),
    interest_paid_direct: Type.Optional(
      Type.Number({ description: 'Interest paid direct', examples: [108488000000] }),
    ),
    dividend_received: Type.Optional(
      Type.Number({ description: 'Dividend received', examples: [108488000000] }),
    ),
    dividend_received_direct: Type.Optional(
      Type.Number({ description: 'Dividend received direct', examples: [108488000000] }),
    ),
    dividend_paid: Type.Optional(
      Type.Number({ description: 'Dividend paid', examples: [108488000000] }),
    ),
    dividend_paid_direct: Type.Optional(
      Type.Number({ description: 'Dividend paid direct', examples: [108488000000] }),
    ),
    change_in_working_capital: Type.Optional(
      Type.Number({ description: 'Change in working capital', examples: [-6577000000] }),
    ),
    change_in_other_working_capital: Type.Optional(
      Type.Number({ description: 'Change in other working capital', examples: [108488000000] }),
    ),
    change_in_receivables: Type.Optional(
      Type.Number({ description: 'Change in receivables', examples: [-417000000] }),
    ),
    changes_in_account_receivables: Type.Optional(
      Type.Number({ description: 'Changes in account receivables', examples: [-1688000000] }),
    ),
    change_in_payables_and_accrued_expense: Type.Optional(
      Type.Number({
        description: 'Change in payables and accrued expense',
        examples: [-1889000000],
      }),
    ),
    change_in_accrued_expense: Type.Optional(
      Type.Number({ description: 'Change in accrued expense', examples: [108488000000] }),
    ),
    change_in_payable: Type.Optional(
      Type.Number({ description: 'Change in payable', examples: [-1889000000] }),
    ),
    change_in_dividend_payable: Type.Optional(
      Type.Number({ description: 'Change in dividend payable', examples: [108488000000] }),
    ),
    change_in_account_payable: Type.Optional(
      Type.Number({ description: 'Change in account payable', examples: [-1889000000] }),
    ),
    change_in_tax_payable: Type.Optional(
      Type.Number({ description: 'Change in tax payable', examples: [108488000000] }),
    ),
    change_in_income_tax_payable: Type.Optional(
      Type.Number({ description: 'Change in income tax payable', examples: [108488000000] }),
    ),
    change_in_interest_payable: Type.Optional(
      Type.Number({ description: 'Change in interest payable', examples: [108488000000] }),
    ),
    change_in_other_current_liabilities: Type.Optional(
      Type.Number({ description: 'Change in other current liabilities', examples: [3031000000] }),
    ),
    change_in_other_current_assets: Type.Optional(
      Type.Number({ description: 'Change in other current assets', examples: [-5684000000] }),
    ),
    change_in_inventory: Type.Optional(
      Type.Number({ description: 'Change in inventory', examples: [-1618000000] }),
    ),
    change_in_prepaid_assets: Type.Optional(
      Type.Number({ description: 'Change in prepaid assets', examples: [108488000000] }),
    ),
    other_non_cash_items: Type.Optional(
      Type.Number({ description: 'Other non cash items', examples: [-2227000000] }),
    ),
    excess_tax_benefit_from_stock_based_compensation: Type.Optional(
      Type.Number({
        description: 'Excess tax benefit from stock based compensation',
        examples: [108488000000],
      }),
    ),
    stock_based_compensation: Type.Optional(
      Type.Number({ description: 'Stock based compensation', examples: [10833000000] }),
    ),
    unrealized_gain_loss_on_investment_securities: Type.Optional(
      Type.Number({
        description: 'Unrealized gain loss on investment securities',
        examples: [108488000000],
      }),
    ),
    provision_and_write_off_of_assets: Type.Optional(
      Type.Number({ description: 'Provision and write off of assets', examples: [108488000000] }),
    ),
    asset_impairment_charge: Type.Optional(
      Type.Number({ description: 'Asset impairment charge', examples: [108488000000] }),
    ),
    amortization_of_securities: Type.Optional(
      Type.Number({ description: 'Amortization of securities', examples: [108488000000] }),
    ),
    deferred_tax: Type.Optional(
      Type.Number({ description: 'Deferred tax', examples: [108488000000] }),
    ),
    deferred_income_tax: Type.Optional(
      Type.Number({ description: 'Deferred income tax', examples: [108488000000] }),
    ),
    depreciation_amortization_depletion: Type.Optional(
      Type.Number({ description: 'Depreciation amortization depletion', examples: [11519000000] }),
    ),
    depletion: Type.Optional(Type.Number({ description: 'Depletion', examples: [108488000000] })),
    depreciation_and_amortization: Type.Optional(
      Type.Number({ description: 'Depreciation and amortization', examples: [11519000000] }),
    ),
    amortization_cash_flow: Type.Optional(
      Type.Number({ description: 'Amortization cash flow', examples: [108488000000] }),
    ),
    amortization_of_intangibles: Type.Optional(
      Type.Number({ description: 'Amortization of intangibles', examples: [108488000000] }),
    ),
    depreciation: Type.Optional(
      Type.Number({ description: 'Depreciation', examples: [108488000000] }),
    ),
    operating_gains_losses: Type.Optional(
      Type.Number({ description: 'Operating gains losses', examples: [108488000000] }),
    ),
    pension_and_employee_benefit_expense: Type.Optional(
      Type.Number({
        description: 'Pension and employee benefit expense',
        examples: [108488000000],
      }),
    ),
    earnings_losses_from_equity_investments: Type.Optional(
      Type.Number({
        description: 'Earnings losses from equity investments',
        examples: [108488000000],
      }),
    ),
    gain_loss_on_investment_securities: Type.Optional(
      Type.Number({ description: 'Gain loss on investment securities', examples: [108488000000] }),
    ),
    net_foreign_currency_exchange_gain_loss: Type.Optional(
      Type.Number({
        description: 'Net foreign currency exchange gain loss',
        examples: [108488000000],
      }),
    ),
    gain_loss_on_sale_of_ppe: Type.Optional(
      Type.Number({ description: 'Gain loss on sale of ppe', examples: [108488000000] }),
    ),
    gain_loss_on_sale_of_business: Type.Optional(
      Type.Number({ description: 'Gain loss on sale of business', examples: [108488000000] }),
    ),
  },
  {
    ref: 'CashFlowData_cash_flow_from_operating_activities',
    description: 'Cash flow from operating activities',
  },
)

export type CashFlowDataCashFlowFromOperatingActivities = Static<
  typeof CashFlowDataCashFlowFromOperatingActivitiesSchema
>

export const CashFlowDataCashFlowFromInvestingActivitiesSchema = Type.Object(
  {
    investing_cash_flow: Type.Optional(
      Type.Number({ description: 'Investing cash flow', examples: [3705000000] }),
    ),
    cash_flow_from_continuing_investing_activities: Type.Optional(
      Type.Number({
        description: 'Cash flow from continuing investing activities',
        examples: [3705000000],
      }),
    ),
    cash_from_discontinued_investing_activities: Type.Optional(
      Type.Number({
        description: 'Cash from discontinued investing activities',
        examples: [108488000000],
      }),
    ),
    net_other_investing_changes: Type.Optional(
      Type.Number({ description: 'Net other investing changes', examples: [-1337000000] }),
    ),
    interest_received_cfi: Type.Optional(
      Type.Number({ description: 'Interest received cfi', examples: [108488000000] }),
    ),
    dividends_received_cfi: Type.Optional(
      Type.Number({ description: 'Dividends received cfi', examples: [108488000000] }),
    ),
    net_investment_purchase_and_sale: Type.Optional(
      Type.Number({ description: 'Net investment purchase and sale', examples: [16001000000] }),
    ),
    sale_of_investment: Type.Optional(
      Type.Number({ description: 'Sale of investment', examples: [45514000000] }),
    ),
    purchase_of_investment: Type.Optional(
      Type.Number({ description: 'Purchase of investment', examples: [-29513000000] }),
    ),
    net_investment_properties_purchase_and_sale: Type.Optional(
      Type.Number({
        description: 'Net investment properties purchase and sale',
        examples: [108488000000],
      }),
    ),
    sale_of_investment_properties: Type.Optional(
      Type.Number({ description: 'Sale of investment properties', examples: [108488000000] }),
    ),
    purchase_of_investment_properties: Type.Optional(
      Type.Number({ description: 'Purchase of investment properties', examples: [108488000000] }),
    ),
    net_business_purchase_and_sale: Type.Optional(
      Type.Number({ description: 'Net business purchase and sale', examples: [108488000000] }),
    ),
    sale_of_business: Type.Optional(
      Type.Number({ description: 'Sale of business', examples: [108488000000] }),
    ),
    purchase_of_business: Type.Optional(
      Type.Number({ description: 'Purchase of business', examples: [108488000000] }),
    ),
    net_intangibles_purchase_and_sale: Type.Optional(
      Type.Number({ description: 'Net intangibles purchase and sale', examples: [108488000000] }),
    ),
    sale_of_intangibles: Type.Optional(
      Type.Number({ description: 'Sale of intangibles', examples: [108488000000] }),
    ),
    purchase_of_intangibles: Type.Optional(
      Type.Number({ description: 'Purchase of intangibles', examples: [108488000000] }),
    ),
    net_ppe_purchase_and_sale: Type.Optional(
      Type.Number({ description: 'Net ppe purchase and sale', examples: [-10959000000] }),
    ),
    sale_of_ppe: Type.Optional(
      Type.Number({ description: 'Sale of ppe', examples: [108488000000] }),
    ),
    purchase_of_ppe: Type.Optional(
      Type.Number({ description: 'Purchase of ppe', examples: [-10959000000] }),
    ),
    capital_expenditure_reported: Type.Optional(
      Type.Number({ description: 'Capital expenditure reported', examples: [108488000000] }),
    ),
    capital_expenditure: Type.Optional(
      Type.Number({ description: 'Capital expenditure', examples: [-10959000000] }),
    ),
  },
  {
    ref: 'CashFlowData_cash_flow_from_investing_activities',
    description: 'Cash flow from investing activities',
  },
)

export type CashFlowDataCashFlowFromInvestingActivities = Static<
  typeof CashFlowDataCashFlowFromInvestingActivitiesSchema
>

export const CashFlowDataCashFlowFromFinancingActivitiesSchema = Type.Object(
  {
    financing_cash_flow: Type.Optional(
      Type.Number({ description: 'Financing cash flow', examples: [-108488000000] }),
    ),
    cash_flow_from_continuing_financing_activities: Type.Optional(
      Type.Number({
        description: 'Cash flow from continuing financing activities',
        examples: [-108488000000],
      }),
    ),
    cash_from_discontinued_financing_activities: Type.Optional(
      Type.Number({
        description: 'Cash from discontinued financing activities',
        examples: [108488000000],
      }),
    ),
    net_other_financing_charges: Type.Optional(
      Type.Number({ description: 'Net other financing charges', examples: [-6012000000] }),
    ),
    interest_paid_cff: Type.Optional(
      Type.Number({ description: 'Interest paid cff', examples: [108488000000] }),
    ),
    proceeds_from_stock_option_exercised: Type.Optional(
      Type.Number({
        description: 'Proceeds from stock option exercised',
        examples: [108488000000],
      }),
    ),
    cash_dividends_paid: Type.Optional(
      Type.Number({ description: 'Cash dividends paid', examples: [-15025000000] }),
    ),
    preferred_stock_dividend_paid: Type.Optional(
      Type.Number({ description: 'Preferred stock dividend paid', examples: [108488000000] }),
    ),
    common_stock_dividend_paid: Type.Optional(
      Type.Number({ description: 'Common stock dividend paid', examples: [-15025000000] }),
    ),
    net_preferred_stock_issuance: Type.Optional(
      Type.Number({ description: 'Net preferred stock issuance', examples: [108488000000] }),
    ),
    preferred_stock_payments: Type.Optional(
      Type.Number({ description: 'Preferred stock payments', examples: [108488000000] }),
    ),
    preferred_stock_issuance: Type.Optional(
      Type.Number({ description: 'Preferred stock issuance', examples: [108488000000] }),
    ),
    net_common_stock_issuance: Type.Optional(
      Type.Number({ description: 'Net common stock issuance', examples: [-77550000000] }),
    ),
    common_stock_payments: Type.Optional(
      Type.Number({ description: 'Common stock payments', examples: [-77550000000] }),
    ),
    common_stock_issuance: Type.Optional(
      Type.Number({ description: 'Common stock issuance', examples: [108488000000] }),
    ),
    repurchase_of_capital_stock: Type.Optional(
      Type.Number({ description: 'Repurchase of capital stock', examples: [-77550000000] }),
    ),
    net_issuance_payments_of_debt: Type.Optional(
      Type.Number({ description: 'Net issuance payments of debt', examples: [-9901000000] }),
    ),
    net_short_term_debt_issuance: Type.Optional(
      Type.Number({ description: 'Net short term debt issuance', examples: [-3978000000] }),
    ),
    short_term_debt_payments: Type.Optional(
      Type.Number({ description: 'Short term debt payments', examples: [108488000000] }),
    ),
    short_term_debt_issuance: Type.Optional(
      Type.Number({ description: 'Short term debt issuance', examples: [108488000000] }),
    ),
    net_long_term_debt_issuance: Type.Optional(
      Type.Number({ description: 'Net long term debt issuance', examples: [-5923000000] }),
    ),
    long_term_debt_payments: Type.Optional(
      Type.Number({ description: 'Long term debt payments', examples: [-11151000000] }),
    ),
    long_term_debt_issuance: Type.Optional(
      Type.Number({ description: 'Long term debt issuance', examples: [5228000000] }),
    ),
    issuance_of_debt: Type.Optional(
      Type.Number({ description: 'Issuance of debt', examples: [5228000000] }),
    ),
    repayment_of_debt: Type.Optional(
      Type.Number({ description: 'Repayment of debt', examples: [-11151000000] }),
    ),
    issuance_of_capital_stock: Type.Optional(
      Type.Number({ description: 'Issuance of capital stock', examples: [108488000000] }),
    ),
  },
  {
    ref: 'CashFlowData_cash_flow_from_financing_activities',
    description: 'Cash flow from financing activities',
  },
)

export type CashFlowDataCashFlowFromFinancingActivities = Static<
  typeof CashFlowDataCashFlowFromFinancingActivitiesSchema
>

export const CashFlowDataSupplementalDataSchema = Type.Object(
  {
    interest_paid_supplemental_data: Type.Optional(
      Type.Number({ description: 'Interest paid supplemental data', examples: [3803000000] }),
    ),
    income_tax_paid_supplemental_data: Type.Optional(
      Type.Number({ description: 'Income tax paid supplemental data', examples: [18679000000] }),
    ),
  },
  { ref: 'CashFlowData_supplemental_data', description: 'Supplemental data' },
)

export type CashFlowDataSupplementalData = Static<typeof CashFlowDataSupplementalDataSchema>

export const CashFlowDataForeignAndDomesticSalesSchema = Type.Object(
  {
    foreign_sales: Type.Optional(
      Type.Number({ description: 'Foreign sales', examples: [108488000000] }),
    ),
    domestic_sales: Type.Optional(
      Type.Number({ description: 'Domestic sales', examples: [108488000000] }),
    ),
    adjusted_geography_segment_data: Type.Optional(
      Type.Number({ description: 'Adjusted geography segment data', examples: [108488000000] }),
    ),
  },
  { ref: 'CashFlowData_foreign_and_domestic_sales', description: 'Foreign and domestic sales' },
)

export type CashFlowDataForeignAndDomesticSales = Static<
  typeof CashFlowDataForeignAndDomesticSalesSchema
>

export const CashFlowDataCashPositionSchema = Type.Object(
  {
    beginning_cash_position: Type.Optional(
      Type.Number({ description: 'Beginning cash position', examples: [24977000000] }),
    ),
    end_cash_position: Type.Optional(
      Type.Number({ description: 'End cash position', examples: [30737000000] }),
    ),
    changes_in_cash: Type.Optional(
      Type.Number({ description: 'Changes in cash', examples: [5760000000] }),
    ),
    other_cash_adjustment_outside_change_in_cash: Type.Optional(
      Type.Number({
        description: 'Other cash adjustment outside change in cash',
        examples: [108488000000],
      }),
    ),
    other_cash_adjustment_inside_change_in_cash: Type.Optional(
      Type.Number({
        description: 'Other cash adjustment inside change in cash',
        examples: [108488000000],
      }),
    ),
    effect_of_exchange_rate_changes: Type.Optional(
      Type.Number({ description: 'Effect of exchange rate changes', examples: [108488000000] }),
    ),
  },
  { ref: 'CashFlowData_cash_position', description: 'Cash position' },
)

export type CashFlowDataCashPosition = Static<typeof CashFlowDataCashPositionSchema>

export const CashFlowDataDirectMethodCashFlowSchema = Type.Object(
  {
    classes_of_cash_receipts_from_operating_activities: Type.Optional(
      Type.Number({
        description: 'Classes of cash receipts from operating activities',
        examples: [108488000000],
      }),
    ),
    other_cash_receipts_from_operating_activities: Type.Optional(
      Type.Number({
        description: 'Other cash receipts from operating activities',
        examples: [108488000000],
      }),
    ),
    receipts_from_government_grants: Type.Optional(
      Type.Number({ description: 'Receipts from government grants', examples: [108488000000] }),
    ),
    receipts_from_customers: Type.Optional(
      Type.Number({ description: 'Receipts from customers', examples: [108488000000] }),
    ),
    classes_of_cash_payments: Type.Optional(
      Type.Number({ description: 'Classes of cash payments', examples: [108488000000] }),
    ),
    other_cash_payments_from_operating_activities: Type.Optional(
      Type.Number({
        description: 'Other cash payments from operating activities',
        examples: [108488000000],
      }),
    ),
    payments_on_behalf_of_employees: Type.Optional(
      Type.Number({ description: 'Payments on behalf of employees', examples: [108488000000] }),
    ),
    payments_to_suppliers_for_goods_and_services: Type.Optional(
      Type.Number({
        description: 'Payments to suppliers for goods and services',
        examples: [108488000000],
      }),
    ),
  },
  { ref: 'CashFlowData_direct_method_cash_flow', description: 'Direct method cash flow' },
)

export type CashFlowDataDirectMethodCashFlow = Static<typeof CashFlowDataDirectMethodCashFlowSchema>

export const CashFlowDataSchema = Type.Object(
  {
    fiscal_date: Type.String({
      description: 'Date of fiscal period ending',
      examples: ['2023-09-30'],
    }),
    year: Type.Optional(
      Type.Integer({ description: 'Year of the cash flow statement', examples: [2024] }),
    ),
    cash_flow_from_operating_activities: Type.Optional(
      CashFlowDataCashFlowFromOperatingActivitiesSchema,
    ),
    cash_flow_from_investing_activities: Type.Optional(
      CashFlowDataCashFlowFromInvestingActivitiesSchema,
    ),
    cash_flow_from_financing_activities: Type.Optional(
      CashFlowDataCashFlowFromFinancingActivitiesSchema,
    ),
    supplemental_data: Type.Optional(CashFlowDataSupplementalDataSchema),
    foreign_and_domestic_sales: Type.Optional(CashFlowDataForeignAndDomesticSalesSchema),
    cash_position: Type.Optional(CashFlowDataCashPositionSchema),
    direct_method_cash_flow: Type.Optional(CashFlowDataDirectMethodCashFlowSchema),
  },
  {
    ref: 'CashFlowData',
    description: 'CashFlowData represents cash flow data for a specific fiscal date',
  },
)

export type CashFlowData = Static<typeof CashFlowDataSchema>

export const CashFlowStructOperatingActivitiesSchema = Type.Object(
  {
    net_income: Type.Optional(
      Type.Number({
        description: 'Returns net income (NI). Calculated as sales minus cost of goods sold',
        examples: [34630000000],
      }),
    ),
    depreciation: Type.Optional(
      Type.Number({
        description: 'Represents depreciation and amortization measure',
        examples: [2697000000],
      }),
    ),
    deferred_taxes: Type.Optional(
      Type.Number({
        description:
          'Stands for taxes that are owed but are not due to be paid until a future date',
        examples: [682000000],
      }),
    ),
    stock_based_compensation: Type.Optional(
      Type.Number({
        description:
          'Refers to share-based compensation as the way of paying employees, executives, and directors of a company with equity in the business',
        examples: [2265000000],
      }),
    ),
    other_non_cash_items: Type.Optional(
      Type.Number({ description: 'Represents other non-cash items', examples: [167000000] }),
    ),
    accounts_receivable: Type.Optional(
      Type.Number({
        description:
          'Represents the balance of money due to a firm for goods or services delivered or used but not yet paid for by customers',
        examples: [-13746000000],
      }),
    ),
    accounts_payable: Type.Optional(
      Type.Number({
        description:
          'Refers to an account within the general ledger that represents an obligation to pay off a short-term debt to creditors or suppliers',
        examples: [19813000000],
      }),
    ),
    other_assets_liabilities: Type.Optional(
      Type.Number({
        description:
          'Represents cumulative changes in inventory, other current assets, other current liabilities, and other working capital',
        examples: [458000000],
      }),
    ),
    operating_cash_flow: Type.Optional(
      Type.Number({
        description:
          "Returns operating cash flow (OCF) measure representing a total amount of cash generated by company's normal business operations",
        examples: [46966000000],
      }),
    ),
  },
  { ref: 'CashFlowStruct_operating_activities', description: 'Operating activities section' },
)

export type CashFlowStructOperatingActivities = Static<
  typeof CashFlowStructOperatingActivitiesSchema
>

export const CashFlowStructInvestingActivitiesSchema = Type.Object(
  {
    capital_expenditures: Type.Optional(
      Type.Number({
        description:
          'Capital expenditures (CapEx) are funds used by a company to acquire, upgrade, and maintain physical assets (PPE)',
        examples: [-2803000000],
      }),
    ),
    net_intangibles: Type.Optional(
      Type.Number({ description: 'Represents purchase of a not physical asset', examples: [0] }),
    ),
    net_acquisitions: Type.Optional(
      Type.Number({
        description: 'Refers to net amount of business purchase and sale',
        examples: [0],
      }),
    ),
    purchase_of_investments: Type.Optional(
      Type.Number({
        description:
          'Represents how much money has been used in making investments, including purchases of physical assets, investments in securities',
        examples: [-34913000000],
      }),
    ),
    sale_of_investments: Type.Optional(
      Type.Number({
        description:
          'Represents how much money has been generated from the sale of securities or assets',
        examples: [21984000000],
      }),
    ),
    other_investing_activity: Type.Optional(
      Type.Number({ description: 'Represents other investing activity', examples: [-374000000] }),
    ),
    investing_cash_flow: Type.Optional(
      Type.Number({
        description: 'Returns total amount of cash flow used in investments',
        examples: [-16106000000],
      }),
    ),
  },
  { ref: 'CashFlowStruct_investing_activities', description: 'Investing activities section' },
)

export type CashFlowStructInvestingActivities = Static<
  typeof CashFlowStructInvestingActivitiesSchema
>

export const CashFlowStructFinancingActivitiesSchema = Type.Object(
  {
    long_term_debt_issuance: Type.Optional(
      Type.Number({
        description:
          'Refers to the issuance of any financial obligations that extend beyond a 12 months period',
        examples: [0],
      }),
    ),
    long_term_debt_payments: Type.Optional(
      Type.Number({
        description:
          'Refers to the payments of any financial obligations that extend beyond a 12 months period',
        examples: [0],
      }),
    ),
    short_term_debt_issuance: Type.Optional(
      Type.Number({
        description:
          'Refers to the issuance of any financial obligations that are expected to be paid off within a year',
        examples: [-1000000000],
      }),
    ),
    common_stock_issuance: Type.Optional(
      Type.Number({
        description:
          'Represents a transaction whereby a company issues its own shares to the marketplace',
        examples: [0],
      }),
    ),
    common_stock_repurchase: Type.Optional(
      Type.Number({
        description:
          'Represents a transaction whereby a company buys back its own shares from the marketplace',
        examples: [-20478000000],
      }),
    ),
    common_dividends: Type.Optional(
      Type.Number({
        description:
          'Returns value of payment doled out by a company to its stockholders in the form of periodic distributions of cash',
        examples: [-3732000000],
      }),
    ),
    other_financing_charges: Type.Optional(
      Type.Number({ description: 'Represents other financing charges', examples: [-2949000000] }),
    ),
    financing_cash_flow: Type.Optional(
      Type.Number({
        description:
          'Returns cash flow from financing activities (CFF), which shows the net flows of cash that are used to fund the company',
        examples: [-28159000000],
      }),
    ),
  },
  { ref: 'CashFlowStruct_financing_activities', description: 'Financing activities section' },
)

export type CashFlowStructFinancingActivities = Static<
  typeof CashFlowStructFinancingActivitiesSchema
>

export const CashFlowStructSchema = Type.Object(
  {
    fiscal_date: Type.String({
      description: 'Date of fiscal period ending',
      examples: ['2021-12-31'],
    }),
    quarter: Type.Optional(
      Type.String({
        description: 'Fiscal quarter. Visible when `&period=quarterly`',
        examples: ['1'],
      }),
    ),
    year: Type.Optional(Type.Integer({ description: 'Fiscal year', examples: [2022] })),
    operating_activities: Type.Optional(CashFlowStructOperatingActivitiesSchema),
    investing_activities: Type.Optional(CashFlowStructInvestingActivitiesSchema),
    financing_activities: Type.Optional(CashFlowStructFinancingActivitiesSchema),
    end_cash_position: Type.Optional(
      Type.Number({
        description:
          'Returns the amount of cash a company has when adding the change in cash and beginning cash balance for the current fiscal period',
        examples: [38630000000],
      }),
    ),
    income_tax_paid: Type.Optional(
      Type.Number({
        description: 'Refers to supplemental data about income tax paid',
        examples: [5235000000],
      }),
    ),
    interest_paid: Type.Optional(
      Type.Number({
        description: 'Refers to supplemental data about interest paid',
        examples: [531000000],
      }),
    ),
    free_cash_flow: Type.Optional(
      Type.Number({
        description:
          'Represents the cash a company generates after accounting for cash outflows to support operations and maintain its capital assets',
        examples: [49769000000],
      }),
    ),
  },
  { ref: 'CashFlowStruct' },
)

export type CashFlowStruct = Static<typeof CashFlowStructSchema>

export const CommoditiesResponseItemSchema = Type.Object(
  {
    symbol: Type.String({
      description: 'Currency pair according to ISO 4217 standard codes with slash(/) delimiter',
      examples: ['XAU/USD'],
    }),
    name: Type.String({ description: 'Full name of the instrument', examples: ['Gold Spot'] }),
    category: Type.String({ description: 'Category of commodity', examples: ['Precious Metal'] }),
    description: Type.String({ description: 'Short description of the commodity' }),
  },
  {
    ref: 'CommoditiesResponseItem',
    description: 'CommoditiesResponseItem represents details of a commodity',
  },
)

export type CommoditiesResponseItem = Static<typeof CommoditiesResponseItemSchema>

export const CountryResponseItemSchema = Type.Object(
  {
    iso2: Type.String({
      description: 'Two-letter country code defined in ISO 3166',
      examples: ['US'],
    }),
    iso3: Type.String({
      description: 'Three-letter country code defined in ISO 3166',
      examples: ['USA'],
    }),
    numeric: Type.String({
      description: 'Numeric country code defined in ISO 3166',
      examples: ['840'],
    }),
    name: Type.String({ description: 'The full name of country', examples: ['United States'] }),
    official_name: Type.String({
      description: 'Official name of country',
      examples: ['United States of America'],
    }),
    capital: Type.String({ description: 'Capital of country', examples: ['Washington D.C.'] }),
    currency: Type.String({ description: 'Currency of country', examples: ['USD'] }),
  },
  {
    ref: 'CountryResponseItem',
    description: 'CountryResponseItem represents details of a country',
  },
)

export type CountryResponseItem = Static<typeof CountryResponseItemSchema>

export const CrossListingsItemSchema = Type.Object(
  {
    symbol: Type.String({ description: 'Ticker symbol of instrument', examples: ['NVDA'] }),
    name: Type.String({ description: 'Name of symbol', examples: ['NVIDIA Corp'] }),
    exchange: Type.String({
      description: 'Exchange where instrument is traded',
      examples: ['NASDAQ'],
    }),
    mic_code: Type.String({
      description: 'Market identifier code (MIC) under ISO 10383 standard',
      examples: ['XNGS'],
    }),
  },
  { ref: 'CrossListingsItem', description: 'Represents details of a cross listing' },
)

export type CrossListingsItem = Static<typeof CrossListingsItemSchema>

export const CrossListingsResultSchema = Type.Object(
  {
    count: Type.Integer({ description: 'Number of cross listings found', examples: [4] }),
    list: Type.Array(CrossListingsItemSchema, {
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
  },
  { ref: 'CrossListingsResult', description: 'Represents the result of cross listings' },
)

export type CrossListingsResult = Static<typeof CrossListingsResultSchema>

export const CrossMetaSchema = Type.Object(
  {
    base_instrument: Type.String({ description: 'Base instrument symbol', examples: ['JPY/USD'] }),
    base_currency: Type.String({ description: 'Base currency' }),
    base_exchange: Type.String({ description: 'Base exchange', examples: ['PHYSICAL CURRENCY'] }),
    interval: Type.String({
      description: 'Interval between two consecutive points in time series',
      examples: ['1min'],
    }),
    quote_instrument: Type.String({
      description: 'Quote instrument symbol',
      examples: ['BTC/USD'],
    }),
    quote_currency: Type.String({ description: 'Quote currency' }),
    quote_exchange: Type.String({ description: 'Quote exchange', examples: ['Coinbase Pro'] }),
  },
  { ref: 'CrossMeta', description: 'Json object with request general information' },
)

export type CrossMeta = Static<typeof CrossMetaSchema>

export const CryptocurrencyExchangesResponseItemSchema = Type.Object(
  { name: Type.String({ description: 'Name of cryptocurrency exchange', examples: ['Binance'] }) },
  { ref: 'CryptocurrencyExchangesResponseItem' },
)

export type CryptocurrencyExchangesResponseItem = Static<
  typeof CryptocurrencyExchangesResponseItemSchema
>

export const CryptocurrencyResponseItemSchema = Type.Object(
  {
    symbol: Type.String({
      description: 'Cryptocurrency pair codes with slash(/) delimiter',
      examples: ['BTC/USD'],
    }),
    available_exchanges: Type.Array(Type.String(), {
      description: 'List of exchanges where the cryptocurrency is available',
      examples: [
        ['ABCC', 'Allcoin', 'BTC-Alpha', 'BTCTurk', 'Bibox', 'n.exchange', 'p2pb2b', 'xBTCe'],
      ],
    }),
    currency_base: Type.String({
      description: 'Base currency of the cryptocurrency pair',
      examples: ['Bitcoin'],
    }),
    currency_quote: Type.String({
      description: 'Quote currency of the cryptocurrency pair',
      examples: ['US Dollar'],
    }),
  },
  {
    ref: 'CryptocurrencyResponseItem',
    description: 'CryptocurrencyResponseItem represents details of a cryptocurrency',
  },
)

export type CryptocurrencyResponseItem = Static<typeof CryptocurrencyResponseItemSchema>

export const DirectHolderItemSchema = Type.Object(
  {
    entity_name: Type.String({
      description: 'Refers to the legal name of the institution',
      examples: ['Public Investment Fund (Investment Company)'],
    }),
    date_reported: Type.Optional(
      Type.String({ description: 'Refers to date reported', examples: ['2025-03-13'] }),
    ),
    shares: Type.Optional(
      Type.Integer({ description: 'Refers to the number of shares owned', examples: [53600000] }),
    ),
    value: Type.Optional(
      Type.Integer({
        description:
          'Total value of shares owned, calculated by multiplying `shares` by the current price',
        examples: [43148000000],
      }),
    ),
    percent_held: Type.Optional(
      Type.Number({
        description:
          'Represents the percentage of shares outstanding that are owned by the financial institution',
        examples: [0],
      }),
    ),
  },
  { ref: 'DirectHolderItem' },
)

export type DirectHolderItem = Static<typeof DirectHolderItemSchema>

export const DividendsCalendarItemSchema = Type.Object(
  {
    symbol: Type.Optional(
      Type.String({ description: 'Ticker symbol of instrument', examples: ['MSFT'] }),
    ),
    mic_code: Type.Optional(
      Type.String({
        description: 'Market identifier code (MIC) under ISO 10383 standard',
        examples: ['XNGS'],
      }),
    ),
    exchange: Type.Optional(
      Type.String({ description: 'Exchange where instrument is traded', examples: ['NASDAQ'] }),
    ),
    ex_date: Type.String({ description: 'Stands for the ex date', examples: ['2024-02-14'] }),
    amount: Type.Number({ description: 'Dividend payment amount', examples: [0.75] }),
  },
  {
    ref: 'DividendsCalendarItem',
    description: 'DividendsCalendarItem represents details of a dividend',
  },
)

export type DividendsCalendarItem = Static<typeof DividendsCalendarItemSchema>

export const ETFsListResponseItemSchema = Type.Object(
  {
    symbol: Type.String({ description: 'Instrument symbol (ticker)', examples: ['IVV'] }),
    name: Type.String({
      description: 'Full name of the fund',
      examples: ['iShares Core S&P 500 ETF'],
    }),
    country: Type.String({
      description: 'Country of fund incorporation',
      examples: ['United States'],
    }),
    mic_code: Type.String({
      description: 'Market identifier code (MIC) under ISO 10383 standard',
      examples: ['XNAS'],
    }),
    fund_family: Type.String({
      description: 'Investment company that manages the fund',
      examples: ['iShares'],
    }),
    fund_type: Type.String({ description: 'Type of fund', examples: ['Large Blend'] }),
  },
  { ref: 'ETFsListResponseItem' },
)

export type ETFsListResponseItem = Static<typeof ETFsListResponseItemSchema>

export const EarningsItemSchema = Type.Object(
  {
    date: Type.String({ description: 'Date of earning release', examples: ['2020-04-30'] }),
    time: Type.Optional(
      Type.String({
        description:
          'Time of earning release, can be either of the following values: `Pre Market`, `After Hours`, `Time Not Supplied`',
        examples: ['After Hours'],
      }),
    ),
    eps_estimate: Type.Optional(
      Type.Number({
        description: 'Analyst estimate of the future company earning',
        examples: [2.09],
      }),
    ),
    eps_actual: Type.Optional(
      Type.Number({ description: 'Actual value of reported earning', examples: [2.55] }),
    ),
    difference: Type.Optional(
      Type.Number({
        description: 'Delta between `eps_actual` and `eps_estimate`',
        examples: [0.46],
      }),
    ),
    surprise_prc: Type.Optional(
      Type.Number({
        description: 'Surprise in the percentage of the `eps_actual` related to `eps_estimate`',
        examples: [22.01],
      }),
    ),
  },
  { ref: 'EarningsItem' },
)

export type EarningsItem = Static<typeof EarningsItemSchema>

export const EdgarFilingFileSchema = Type.Object(
  {
    name: Type.String({ description: 'File name', examples: ['primary_doc.html'] }),
    size: Type.Optional(Type.Integer({ description: 'File size', examples: [2980] })),
    type: Type.String({ description: 'File type', examples: ['144'] }),
    url: Type.String({
      description: 'File full url',
      examples: [
        'https://www.sec.gov/Archives/edgar/data/1711463/000197185724000581/primary_doc.xml',
      ],
    }),
  },
  { ref: 'EdgarFilingFile', description: 'Filing file object' },
)

export type EdgarFilingFile = Static<typeof EdgarFilingFileSchema>

export const EdgarFilingValueSchema = Type.Object(
  {
    cik: Type.Integer({ description: 'CIK code', examples: [1711463] }),
    filed_at: Type.Integer({
      description: 'Filing date in UNIX timestamp',
      examples: [1726617600],
    }),
    files: Type.Optional(Type.Array(EdgarFilingFileSchema, { description: 'Filing files' })),
    filing_url: Type.String({
      description: 'Full URL of the filing',
      examples: ['https://www.sec.gov/Archives/edgar/data/1711463/0001971857-24-000581-index.htm'],
    }),
    form_type: Type.String({ description: 'Filing form type', examples: ['144'] }),
    ticker: Type.Array(Type.String(), {
      description: 'Ticker symbols associated with the filing',
      examples: [['AAPL']],
    }),
  },
  { ref: 'EdgarFilingValue', description: 'Filing value object' },
)

export type EdgarFilingValue = Static<typeof EdgarFilingValueSchema>

export const EtfResponseItemAccessSchema = Type.Object(
  {
    global: Type.String({ description: 'Level of access to the symbol', examples: ['Basic'] }),
    plan: Type.String({
      description: 'The individual plan name for the symbol',
      examples: ['Basic'],
    }),
    plan_business: Type.String({
      description: 'The business plan name for the symbol',
      examples: ['Basic'],
    }),
  },
  {
    ref: 'EtfResponseItem_access',
    description: 'Info on which plan symbol is available (displayed then `show_plan` is `true`)',
  },
)

export type EtfResponseItemAccess = Static<typeof EtfResponseItemAccessSchema>

export const EtfResponseItemSchema = Type.Object(
  {
    symbol: Type.String({ description: 'Instrument symbol (ticker)', examples: ['SPY'] }),
    name: Type.String({
      description: 'Full name of the ETF',
      examples: ['SPDR S&P 500 ETF Trust'],
    }),
    currency: Type.String({
      description: 'Currency of the ETF according to the ISO 4217 standard',
      examples: ['USD'],
    }),
    exchange: Type.String({ description: 'Exchange where the ETF is traded', examples: ['NYSE'] }),
    mic_code: Type.String({
      description: 'Market identifier code (MIC) under ISO 10383 standard',
      examples: ['ARCX'],
    }),
    country: Type.String({
      description: 'Country where the ETF is located',
      examples: ['United States'],
    }),
    figi_code: Type.String({
      description: 'Financial instrument global identifier (FIGI)',
      examples: ['BBG000BDTF76'],
    }),
    cfi_code: Type.String({
      description: 'Classification of Financial Instruments (CFI)',
      examples: ['CECILU'],
    }),
    isin: Type.String({
      description:
        'International securities identification number (ISIN). Available with the <a href="https://twelvedata.com/account/add-ons">ISIN Data add-on</a>.',
      examples: ['US78462F1030'],
    }),
    cusip: Type.String({
      description:
        'A unique nine-character alphanumeric code used to identify financial securities, ensuring accurate data retrieval for the specified asset. Available with the <a href="https://twelvedata.com/account/add-ons">CUSIP Data add-on</a>.',
      examples: ['037833100'],
    }),
    access: Type.Optional(EtfResponseItemAccessSchema),
  },
  { ref: 'EtfResponseItem', description: 'EtfResponseItem represents details of an ETF' },
)

export type EtfResponseItem = Static<typeof EtfResponseItemSchema>

export const ExchangeScheduleSessionSchema = Type.Object(
  {
    open_time: Type.String({ description: 'Opening time of the session', examples: ['04:00:00'] }),
    close_time: Type.String({ description: 'Closing time of the session', examples: ['09:30:00'] }),
    session_name: Type.String({ description: 'Name of the session', examples: ['Pre market'] }),
    session_type: Type.String({ description: 'Type of the session', examples: ['pre'] }),
  },
  {
    ref: 'ExchangeScheduleSession',
    description: 'ExchangeScheduleSession represents a trading session',
  },
)

export type ExchangeScheduleSession = Static<typeof ExchangeScheduleSessionSchema>

export const ExchangeScheduleResponseItemSchema = Type.Object(
  {
    title: Type.String({
      description: 'Official name of exchange',
      examples: ['NASDAQ/NGS (Global Select Market)'],
    }),
    name: Type.String({ description: 'Name of exchange', examples: ['NASDAQ'] }),
    code: Type.String({
      description: 'Market identifier code (MIC) under ISO 10383 standard',
      examples: ['XNYS'],
    }),
    country: Type.String({
      description: 'Country to which stock exchange belongs to',
      examples: ['United States'],
    }),
    time_zone: Type.String({
      description: 'Time zone where exchange is located',
      examples: ['America/New_York'],
    }),
    sessions: Type.Array(ExchangeScheduleSessionSchema, { description: 'Exchange trading hours' }),
  },
  {
    ref: 'ExchangeScheduleResponseItem',
    description: 'ExchangeScheduleResponseItem represents details of an exchange schedule',
  },
)

export type ExchangeScheduleResponseItem = Static<typeof ExchangeScheduleResponseItemSchema>

export const ExchangesResponseItemAccessSchema = Type.Object(
  {
    global: Type.String({ description: 'Level of access to the symbol', examples: ['Pro'] }),
    plan: Type.String({
      description: 'The individual plan name for the symbol',
      examples: ['Pro'],
    }),
    plan_business: Type.String({
      description: 'The business plan name for the symbol',
      examples: ['Venture'],
    }),
  },
  {
    ref: 'ExchangesResponseItemAccess',
    description: 'Info on which plan symbol is available (displayed then `show_plan` is `true`)',
  },
)

export type ExchangesResponseItemAccess = Static<typeof ExchangesResponseItemAccessSchema>

export const ExchangesResponseItemSchema = Type.Object(
  {
    title: Type.String({
      description: 'Title of exchange',
      examples: ['Argentinian Stock Exchange'],
    }),
    name: Type.String({ description: 'Name of exchange', examples: ['BCBA'] }),
    code: Type.String({
      description: 'Market identifier code (MIC) under ISO 10383 standard',
      examples: ['XBUE'],
    }),
    country: Type.String({
      description: 'Country to which stock exchange belongs to',
      examples: ['Argentina'],
    }),
    timezone: Type.String({
      description: 'Time zone where exchange is located',
      examples: ['America/Argentina/Buenos_Aires'],
    }),
    access: Type.Optional(ExchangesResponseItemAccessSchema),
  },
  {
    ref: 'ExchangesResponseItem',
    description: 'ExchangesResponseItem represents details of an exchange',
  },
)

export type ExchangesResponseItem = Static<typeof ExchangesResponseItemSchema>

export const ForexResponseItemSchema = Type.Object(
  {
    symbol: Type.String({
      description: 'Currency pair according to ISO 4217 standard codes with slash(/) delimiter',
      examples: ['EUR/USD'],
    }),
    currency_group: Type.String({
      description:
        'Group to which currency pair belongs to, could be: Major, Minor, Exotic and Exotic-Cross',
      examples: ['Major'],
    }),
    currency_base: Type.String({
      description: 'Base currency name according to ISO 4217 standard',
      examples: ['EUR'],
    }),
    currency_quote: Type.String({
      description: 'Quote currency name according to ISO 4217 standard',
      examples: ['USD'],
    }),
  },
  { ref: 'ForexResponseItem', description: 'ForexResponseItem represents details of a forex pair' },
)

export type ForexResponseItem = Static<typeof ForexResponseItemSchema>

export const FundHolderItemSchema = Type.Object(
  {
    entity_name: Type.String({
      description: 'Refers to the legal name of the institution',
      examples: ['VANGUARD INDEX FUNDS-Vanguard Total Stock Market Index Fund'],
    }),
    date_reported: Type.Optional(
      Type.String({ description: 'Refers to date reported', examples: ['2025-09-30'] }),
    ),
    shares: Type.Optional(
      Type.Integer({ description: 'Refers to the number of shares owned', examples: [467135722] }),
    ),
    value: Type.Optional(
      Type.Integer({
        description:
          'Total value of shares owned, calculated by multiplying `shares` by the current price',
        examples: [129695568698],
      }),
    ),
    percent_held: Type.Optional(
      Type.Number({
        description:
          'Represents the percentage of shares outstanding that are owned by the financial institution',
        examples: [0.031600002],
      }),
    ),
  },
  { ref: 'FundHolderItem' },
)

export type FundHolderItem = Static<typeof FundHolderItemSchema>

export const FundResponseItemSchema = Type.Object(
  {
    symbol: Type.String({ description: 'Instrument symbol (ticker)', examples: ['DIVI'] }),
    name: Type.String({
      description: 'Full name of the fund',
      examples: ['AdvisorShares Athena High Dividend ETF'],
    }),
    country: Type.String({
      description: 'Country where the fund is located',
      examples: ['United States'],
    }),
    currency: Type.String({
      description: 'Currency of the fund according to the ISO 4217 standard',
      examples: ['USD'],
    }),
    exchange: Type.String({ description: 'Exchange where the fund is traded', examples: ['NYSE'] }),
    mic_code: Type.String({
      description: 'Market identifier code (MIC) under ISO 10383 standard',
      examples: ['ARCX'],
    }),
    type: Type.String({ description: 'Type of the fund', examples: ['ETF'] }),
    figi_code: Type.String({
      description: 'Financial instrument global identifier (FIGI)',
      examples: ['BBG00161BCW4'],
    }),
    cfi_code: Type.String({
      description: 'Classification of Financial Instruments (CFI)',
      examples: ['CECILU'],
    }),
    isin: Type.String({
      description:
        'International securities identification number (ISIN). Available with the <a href="https://twelvedata.com/account/add-ons">ISIN Data add-on</a>.',
      examples: ['GB00B65TLW28'],
    }),
    cusip: Type.String({
      description:
        'A unique nine-character alphanumeric code used to identify financial securities, ensuring accurate data retrieval for the specified asset. Available with the <a href="https://twelvedata.com/account/add-ons">CUSIP Data add-on</a>.',
      examples: ['35473P108'],
    }),
    access: Type.Optional(EtfResponseItemAccessSchema),
  },
  { ref: 'FundResponseItem', description: 'FundResponseItem represents details of a fund' },
)

export type FundResponseItem = Static<typeof FundResponseItemSchema>

export const GetAssetsResponseItemSchema = Type.Object(
  {
    code: Type.String({ description: 'Currency code', examples: ['AUD'] }),
    description: Type.Optional(
      Type.String({ description: 'Description of the asset', examples: ['Australian Dollar'] }),
    ),
    icon: Type.Optional(
      Type.String({
        description: 'Icon of the asset',
        examples: ['https://twelvedata.com/icons/AUD.svg'],
      }),
    ),
    mic_code: Type.String({
      description: 'Market identifier code, e.g. DIGITAL_CURRENCY, PHYSICAL_CURRENCY, etc.',
      examples: ['PHYSICAL_CURRENCY'],
    }),
    symbol: Type.Optional(Type.String({ description: 'Currency symbol', examples: ['A$'] })),
  },
  { ref: 'GetAssetsResponseItem' },
)

export type GetAssetsResponseItem = Static<typeof GetAssetsResponseItemSchema>

export const IncomeStatementBlockOperatingExpenseSchema = Type.Object(
  {
    research_and_development: Type.Optional(
      Type.Integer({
        description: 'Refers to research & development (R&D) expenses',
        examples: [6306000000],
      }),
    ),
    selling_general_and_administrative: Type.Optional(
      Type.Integer({
        description: 'Refers to selling, general and administrative (SG&A) expenses',
        examples: [6449000000],
      }),
    ),
    other_operating_expenses: Type.Optional(
      Type.Integer({ description: 'Refers to other operating expenses', examples: [0] }),
    ),
  },
  { ref: 'IncomeStatementBlock_operating_expense', description: 'Operating expense details' },
)

export type IncomeStatementBlockOperatingExpense = Static<
  typeof IncomeStatementBlockOperatingExpenseSchema
>

export const IncomeStatementBlockNonOperatingInterestSchema = Type.Object(
  {
    income: Type.Optional(
      Type.Integer({
        description: 'Refers to non-operating interest income',
        examples: [650000000],
      }),
    ),
    expense: Type.Optional(
      Type.Integer({
        description: 'Refers to non-operating interest expense',
        examples: [694000000],
      }),
    ),
  },
  {
    ref: 'IncomeStatementBlock_non_operating_interest',
    description: 'Non-operating interest details',
  },
)

export type IncomeStatementBlockNonOperatingInterest = Static<
  typeof IncomeStatementBlockNonOperatingInterestSchema
>

export const IncomeStatementBlockSchema = Type.Object(
  {
    fiscal_date: Type.String({
      description: 'Date of fiscal period ending',
      examples: ['2021-12-31'],
    }),
    quarter: Type.Optional(
      Type.Integer({
        description: 'Fiscal quarter. Visible when `&period=quarterly`',
        examples: [1],
      }),
    ),
    year: Type.Optional(Type.Integer({ description: 'Fiscal year', examples: [2022] })),
    sales: Type.Optional(
      Type.Integer({ description: 'Refers to total reported revenue', examples: [123945000000] }),
    ),
    cost_of_goods: Type.Optional(
      Type.Integer({ description: 'Refers to cost of revenue', examples: [69702000000] }),
    ),
    gross_profit: Type.Optional(
      Type.Integer({
        description: 'Refers to net gross profit: `sales` - `cost_of_goods`',
        examples: [54243000000],
      }),
    ),
    operating_expense: Type.Optional(IncomeStatementBlockOperatingExpenseSchema),
    operating_income: Type.Optional(
      Type.Integer({
        description:
          'Refers to net operating income: `gross_profit` - `research_and_development` - `selling_general_and_administrative`',
        examples: [41488000000],
      }),
    ),
    non_operating_interest: Type.Optional(IncomeStatementBlockNonOperatingInterestSchema),
    other_income_expense: Type.Optional(
      Type.Integer({ description: 'Refers to other incomes or expenses', examples: [-203000000] }),
    ),
    pretax_income: Type.Optional(
      Type.Integer({
        description:
          'Refers to earnings before tax: `operating_income` + `net_non_operating_interest` - `other_income_expense`',
        examples: [41241000000],
      }),
    ),
    income_tax: Type.Optional(
      Type.Integer({ description: 'Refers to a tax provision', examples: [6611000000] }),
    ),
    net_income: Type.Optional(
      Type.Integer({
        description: 'Refers to net income: `pretax_income` - `income_tax`',
        examples: [34630000000],
      }),
    ),
    eps_basic: Type.Optional(
      Type.Number({ description: 'Refers to earnings per share (EPS)', examples: [2.11] }),
    ),
    eps_diluted: Type.Optional(
      Type.Number({ description: 'Refers to diluted earnings per share (EPS)', examples: [2.1] }),
    ),
    basic_shares_outstanding: Type.Optional(
      Type.Integer({
        description: 'Refers for the shares outstanding held by all its shareholders',
        examples: [16391724000],
      }),
    ),
    diluted_shares_outstanding: Type.Optional(
      Type.Integer({
        description:
          'Refers to the total number of shares a company would have if all dilutive securities were exercised and converted into shares',
        examples: [16391724000],
      }),
    ),
    ebit: Type.Optional(
      Type.Integer({
        description: 'Refers to earnings before interest and taxes (EBIT) measure',
        examples: [41488000000],
      }),
    ),
    ebitda: Type.Optional(
      Type.Integer({
        description:
          'Refers to EBITDA (earnings before interest, taxes, depreciation, and amortization) measure',
        examples: [44632000000],
      }),
    ),
    net_income_continuous_operations: Type.Optional(
      Type.Integer({
        description:
          'Refers to the after-tax earnings that a business has generated from its operational activities',
        examples: [0],
      }),
    ),
    minority_interests: Type.Optional(
      Type.Integer({
        description: 'Refers to amount of minority interests paid out',
        examples: [0],
      }),
    ),
    preferred_stock_dividends: Type.Optional(
      Type.Integer({
        description:
          "Refers to dividend that is allocated to and paid on a company's preferred shares",
        examples: [0],
      }),
    ),
  },
  { ref: 'IncomeStatementBlock' },
)

export type IncomeStatementBlock = Static<typeof IncomeStatementBlockSchema>

export const IncomeStatementItemRevenueSchema = Type.Object(
  {
    total_revenue: Type.Optional(
      Type.Number({ description: 'Total revenue', examples: [383285000000] }),
    ),
    operating_revenue: Type.Optional(
      Type.Number({ description: 'Operating revenue', examples: [383285000000] }),
    ),
  },
  { ref: 'IncomeStatementItem_revenue', description: 'Revenue information' },
)

export type IncomeStatementItemRevenue = Static<typeof IncomeStatementItemRevenueSchema>

export const IncomeStatementItemGrossProfitCostOfRevenueSchema = Type.Object(
  {
    cost_of_revenue_value: Type.Optional(
      Type.Number({ description: 'Cost of revenue value', examples: [214137000000] }),
    ),
    excise_taxes: Type.Optional(
      Type.Number({ description: 'Excise taxes', examples: [214137000000] }),
    ),
    reconciled_cost_of_revenue: Type.Optional(
      Type.Number({ description: 'Reconciled cost of revenue', examples: [214137000000] }),
    ),
  },
  {
    ref: 'IncomeStatementItem_gross_profit_cost_of_revenue',
    description: 'Cost of revenue information',
  },
)

export type IncomeStatementItemGrossProfitCostOfRevenue = Static<
  typeof IncomeStatementItemGrossProfitCostOfRevenueSchema
>

export const IncomeStatementItemGrossProfitSchema = Type.Object(
  {
    gross_profit_value: Type.Optional(
      Type.Number({ description: 'Gross profit value', examples: [169148000000] }),
    ),
    cost_of_revenue: Type.Optional(IncomeStatementItemGrossProfitCostOfRevenueSchema),
  },
  { ref: 'IncomeStatementItem_gross_profit', description: 'Gross profit information' },
)

export type IncomeStatementItemGrossProfit = Static<typeof IncomeStatementItemGrossProfitSchema>

export const IncomeStatementItemOperatingIncomeSchema = Type.Object(
  {
    operating_income_value: Type.Optional(
      Type.Number({ description: 'Operating income value', examples: [114301000000] }),
    ),
    total_operating_income_as_reported: Type.Optional(
      Type.Number({ description: 'Total operating income as reported', examples: [114301000000] }),
    ),
    operating_expense: Type.Optional(
      Type.Number({ description: 'Operating expense', examples: [54847000000] }),
    ),
    other_operating_expenses: Type.Optional(
      Type.Number({ description: 'Other operating expenses', examples: [114301000000] }),
    ),
    total_expenses: Type.Optional(
      Type.Number({ description: 'Total expenses', examples: [268984000000] }),
    ),
  },
  { ref: 'IncomeStatementItem_operating_income', description: 'Operating income information' },
)

export type IncomeStatementItemOperatingIncome = Static<
  typeof IncomeStatementItemOperatingIncomeSchema
>

export const IncomeStatementItemNetIncomeSchema = Type.Object(
  {
    net_income_value: Type.Optional(
      Type.Number({ description: 'Net income value', examples: [96995000000] }),
    ),
    net_income_common_stockholders: Type.Optional(
      Type.Number({ description: 'Net income common stockholders', examples: [96995000000] }),
    ),
    net_income_including_noncontrolling_interests: Type.Optional(
      Type.Number({
        description: 'Net income including noncontrolling interests',
        examples: [96995000000],
      }),
    ),
    net_income_from_tax_loss_carryforward: Type.Optional(
      Type.Number({
        description: 'Net income from tax loss carryforward',
        examples: [96995000000],
      }),
    ),
    net_income_extraordinary: Type.Optional(
      Type.Number({ description: 'Net income extraordinary', examples: [96995000000] }),
    ),
    net_income_discontinuous_operations: Type.Optional(
      Type.Number({ description: 'Net income discontinuous operations', examples: [96995000000] }),
    ),
    net_income_continuous_operations: Type.Optional(
      Type.Number({ description: 'Net income continuous operations', examples: [96995000000] }),
    ),
    net_income_from_continuing_operation_net_minority_interest: Type.Optional(
      Type.Number({
        description: 'Net income from continuing operation net minority interest',
        examples: [96995000000],
      }),
    ),
    net_income_from_continuing_and_discontinued_operation: Type.Optional(
      Type.Number({
        description: 'Net income from continuing and discontinued operation',
        examples: [96995000000],
      }),
    ),
    normalized_income: Type.Optional(
      Type.Number({ description: 'Normalized income', examples: [96995000000] }),
    ),
    minority_interests: Type.Optional(
      Type.Number({ description: 'Minority interests', examples: [96995000000] }),
    ),
  },
  { ref: 'IncomeStatementItem_net_income', description: 'Net income information' },
)

export type IncomeStatementItemNetIncome = Static<typeof IncomeStatementItemNetIncomeSchema>

export const IncomeStatementItemEarningsPerShareSchema = Type.Object(
  {
    diluted_eps: Type.Optional(Type.Number({ description: 'Diluted EPS', examples: [6.13] })),
    basic_eps: Type.Optional(Type.Number({ description: 'Basic EPS', examples: [6.16] })),
    continuing_and_discontinued_diluted_eps: Type.Optional(
      Type.Number({ description: 'Continuing and discontinued diluted EPS', examples: [6.16] }),
    ),
    continuing_and_discontinued_basic_eps: Type.Optional(
      Type.Number({ description: 'Continuing and discontinued basic EPS', examples: [6.16] }),
    ),
    normalized_diluted_eps: Type.Optional(
      Type.Number({ description: 'Normalized diluted EPS', examples: [6.16] }),
    ),
    normalized_basic_eps: Type.Optional(
      Type.Number({ description: 'Normalized basic EPS', examples: [6.16] }),
    ),
    reported_normalized_diluted_eps: Type.Optional(
      Type.Number({ description: 'Reported normalized diluted EPS', examples: [6.16] }),
    ),
    reported_normalized_basic_eps: Type.Optional(
      Type.Number({ description: 'Reported normalized basic EPS', examples: [6.16] }),
    ),
    diluted_eps_other_gains_losses: Type.Optional(
      Type.Number({ description: 'Diluted EPS other gains losses', examples: [6.16] }),
    ),
    tax_loss_carryforward_diluted_eps: Type.Optional(
      Type.Number({ description: 'Tax loss carryforward diluted EPS', examples: [6.16] }),
    ),
    diluted_accounting_change: Type.Optional(
      Type.Number({ description: 'Diluted accounting change', examples: [6.16] }),
    ),
    diluted_extraordinary: Type.Optional(
      Type.Number({ description: 'Diluted extraordinary', examples: [6.16] }),
    ),
    diluted_discontinuous_operations: Type.Optional(
      Type.Number({ description: 'Diluted discontinuous operations', examples: [6.16] }),
    ),
    diluted_continuous_operations: Type.Optional(
      Type.Number({ description: 'Diluted continuous operations', examples: [6.16] }),
    ),
    basic_eps_other_gains_losses: Type.Optional(
      Type.Number({ description: 'Basic EPS other gains losses', examples: [6.16] }),
    ),
    tax_loss_carryforward_basic_eps: Type.Optional(
      Type.Number({ description: 'Tax loss carryforward basic EPS', examples: [6.16] }),
    ),
    basic_accounting_change: Type.Optional(
      Type.Number({ description: 'Basic accounting change', examples: [6.16] }),
    ),
    basic_extraordinary: Type.Optional(
      Type.Number({ description: 'Basic extraordinary', examples: [6.16] }),
    ),
    basic_discontinuous_operations: Type.Optional(
      Type.Number({ description: 'Basic discontinuous operations', examples: [6.16] }),
    ),
    basic_continuous_operations: Type.Optional(
      Type.Number({ description: 'Basic continuous operations', examples: [6.16] }),
    ),
    diluted_ni_avail_to_common_stockholders: Type.Optional(
      Type.Number({
        description: 'Diluted NI available to common stockholders',
        examples: [96995000000],
      }),
    ),
    average_dilution_earnings: Type.Optional(
      Type.Number({ description: 'Average dilution earnings', examples: [96995000000] }),
    ),
  },
  { ref: 'IncomeStatementItem_earnings_per_share', description: 'Earnings per share information' },
)

export type IncomeStatementItemEarningsPerShare = Static<
  typeof IncomeStatementItemEarningsPerShareSchema
>

export const IncomeStatementItemExpensesSchema = Type.Object(
  {
    total_expenses: Type.Optional(
      Type.Number({ description: 'Total expenses', examples: [268984000000] }),
    ),
    selling_general_and_administration_expense: Type.Optional(
      Type.Number({
        description: 'Selling general and administration expense',
        examples: [24932000000],
      }),
    ),
    selling_and_marketing_expense: Type.Optional(
      Type.Number({ description: 'Selling and marketing expense', examples: [24932000000] }),
    ),
    general_and_administrative_expense: Type.Optional(
      Type.Number({ description: 'General and administrative expense', examples: [24932000000] }),
    ),
    other_general_and_administrative_expense: Type.Optional(
      Type.Number({
        description: 'Other general and administrative expense',
        examples: [24932000000],
      }),
    ),
    depreciation_amortization_depletion_income_statement: Type.Optional(
      Type.Number({
        description: 'Depreciation amortization depletion income statement',
        examples: [29915000000],
      }),
    ),
    research_and_development_expense: Type.Optional(
      Type.Number({ description: 'Research and development expense', examples: [29915000000] }),
    ),
    insurance_and_claims_expense: Type.Optional(
      Type.Number({ description: 'Insurance and claims expense', examples: [29915000000] }),
    ),
    rent_and_landing_fees: Type.Optional(
      Type.Number({ description: 'Rent and landing fees', examples: [29915000000] }),
    ),
    salaries_and_wages_expense: Type.Optional(
      Type.Number({ description: 'Salaries and wages expense', examples: [29915000000] }),
    ),
    rent_expense_supplemental: Type.Optional(
      Type.Number({ description: 'Rent expense supplemental', examples: [29915000000] }),
    ),
    provision_for_doubtful_accounts: Type.Optional(
      Type.Number({ description: 'Provision for doubtful accounts', examples: [29915000000] }),
    ),
  },
  { ref: 'IncomeStatementItem_expenses', description: 'Expenses information' },
)

export type IncomeStatementItemExpenses = Static<typeof IncomeStatementItemExpensesSchema>

export const IncomeStatementItemInterestIncomeAndExpenseSchema = Type.Object(
  {
    interest_income: Type.Optional(
      Type.Number({ description: 'Interest income', examples: [3750000000] }),
    ),
    interest_expense: Type.Optional(
      Type.Number({ description: 'Interest expense', examples: [3933000000] }),
    ),
    net_interest_income: Type.Optional(
      Type.Number({ description: 'Net interest income', examples: [-183000000] }),
    ),
    net_non_operating_interest_income_expense: Type.Optional(
      Type.Number({
        description: 'Net non operating interest income expense',
        examples: [-183000000],
      }),
    ),
    interest_expense_non_operating: Type.Optional(
      Type.Number({ description: 'Interest expense non operating', examples: [3933000000] }),
    ),
    interest_income_non_operating: Type.Optional(
      Type.Number({ description: 'Interest income non operating', examples: [3750000000] }),
    ),
  },
  {
    ref: 'IncomeStatementItem_interest_income_and_expense',
    description: 'Interest income and expense information',
  },
)

export type IncomeStatementItemInterestIncomeAndExpense = Static<
  typeof IncomeStatementItemInterestIncomeAndExpenseSchema
>

export const IncomeStatementItemOtherIncomeAndExpensesSchema = Type.Object(
  {
    other_income_expense: Type.Optional(
      Type.Number({ description: 'Other income expense', examples: [-382000000] }),
    ),
    other_non_operating_income_expenses: Type.Optional(
      Type.Number({ description: 'Other non operating income expenses', examples: [-382000000] }),
    ),
    special_income_charges: Type.Optional(
      Type.Number({ description: 'Special income charges', examples: [382000000] }),
    ),
    gain_on_sale_of_ppe: Type.Optional(
      Type.Number({ description: 'Gain on sale of PPE', examples: [382000000] }),
    ),
    gain_on_sale_of_business: Type.Optional(
      Type.Number({ description: 'Gain on sale of business', examples: [382000000] }),
    ),
    gain_on_sale_of_security: Type.Optional(
      Type.Number({ description: 'Gain on sale of security', examples: [382000000] }),
    ),
    other_special_charges: Type.Optional(
      Type.Number({ description: 'Other special charges', examples: [382000000] }),
    ),
    write_off: Type.Optional(Type.Number({ description: 'Write off', examples: [382000000] })),
    impairment_of_capital_assets: Type.Optional(
      Type.Number({ description: 'Impairment of capital assets', examples: [382000000] }),
    ),
    restructuring_and_merger_acquisition: Type.Optional(
      Type.Number({ description: 'Restructuring and merger acquisition', examples: [382000000] }),
    ),
    securities_amortization: Type.Optional(
      Type.Number({ description: 'Securities amortization', examples: [382000000] }),
    ),
    earnings_from_equity_interest: Type.Optional(
      Type.Number({ description: 'Earnings from equity interest', examples: [382000000] }),
    ),
    earnings_from_equity_interest_net_of_tax: Type.Optional(
      Type.Number({
        description: 'Earnings from equity interest net of tax',
        examples: [382000000],
      }),
    ),
    total_other_finance_cost: Type.Optional(
      Type.Number({ description: 'Total other finance cost', examples: [382000000] }),
    ),
  },
  {
    ref: 'IncomeStatementItem_other_income_and_expenses',
    description: 'Other income and expenses information',
  },
)

export type IncomeStatementItemOtherIncomeAndExpenses = Static<
  typeof IncomeStatementItemOtherIncomeAndExpensesSchema
>

export const IncomeStatementItemTaxesSchema = Type.Object(
  {
    tax_provision: Type.Optional(
      Type.Number({ description: 'Tax provision', examples: [16741000000] }),
    ),
    tax_effect_of_unusual_items: Type.Optional(
      Type.Number({ description: 'Tax effect of unusual items', examples: [0] }),
    ),
    tax_rate_for_calculations: Type.Optional(
      Type.Number({ description: 'Tax rate for calculations', examples: [0.147] }),
    ),
    other_taxes: Type.Optional(Type.Number({ description: 'Other taxes', examples: [0] })),
  },
  { ref: 'IncomeStatementItem_taxes', description: 'Taxes information' },
)

export type IncomeStatementItemTaxes = Static<typeof IncomeStatementItemTaxesSchema>

export const IncomeStatementItemDepreciationAndAmortizationSchema = Type.Object(
  {
    depreciation_amortization_depletion: Type.Optional(
      Type.Number({ description: 'Depreciation amortization depletion', examples: [129188000000] }),
    ),
    amortization_of_intangibles: Type.Optional(
      Type.Number({ description: 'Amortization of intangibles', examples: [129188000000] }),
    ),
    depreciation: Type.Optional(
      Type.Number({ description: 'Depreciation', examples: [129188000000] }),
    ),
    amortization: Type.Optional(
      Type.Number({ description: 'Amortization', examples: [129188000000] }),
    ),
    depletion: Type.Optional(Type.Number({ description: 'Depletion', examples: [129188000000] })),
    depreciation_and_amortization_in_income_statement: Type.Optional(
      Type.Number({
        description: 'Depreciation and amortization in income statement',
        examples: [129188000000],
      }),
    ),
  },
  {
    ref: 'IncomeStatementItem_depreciation_and_amortization',
    description: 'Depreciation and amortization information',
  },
)

export type IncomeStatementItemDepreciationAndAmortization = Static<
  typeof IncomeStatementItemDepreciationAndAmortizationSchema
>

export const IncomeStatementItemEbitdaSchema = Type.Object(
  {
    ebitda_value: Type.Optional(
      Type.Number({ description: 'EBITDA value', examples: [129188000000] }),
    ),
    normalized_ebitda_value: Type.Optional(
      Type.Number({ description: 'Normalized EBITDA value', examples: [129188000000] }),
    ),
    ebit_value: Type.Optional(Type.Number({ description: 'EBIT value', examples: [117669000000] })),
  },
  { ref: 'IncomeStatementItem_ebitda', description: 'EBITDA information' },
)

export type IncomeStatementItemEbitda = Static<typeof IncomeStatementItemEbitdaSchema>

export const IncomeStatementItemDividendsAndSharesSchema = Type.Object(
  {
    dividend_per_share: Type.Optional(
      Type.Number({ description: 'Dividend per share', examples: [15812547000] }),
    ),
    diluted_average_shares: Type.Optional(
      Type.Number({ description: 'Diluted average shares', examples: [15812547000] }),
    ),
    basic_average_shares: Type.Optional(
      Type.Number({ description: 'Basic average shares', examples: [15744231000] }),
    ),
    preferred_stock_dividends: Type.Optional(
      Type.Number({ description: 'Preferred stock dividends', examples: [15744231000] }),
    ),
    other_under_preferred_stock_dividend: Type.Optional(
      Type.Number({ description: 'Other under preferred stock dividend', examples: [15744231000] }),
    ),
  },
  {
    ref: 'IncomeStatementItem_dividends_and_shares',
    description: 'Dividends and shares information',
  },
)

export type IncomeStatementItemDividendsAndShares = Static<
  typeof IncomeStatementItemDividendsAndSharesSchema
>

export const IncomeStatementItemUnusualItemsSchema = Type.Object(
  {
    total_unusual_items: Type.Optional(
      Type.Number({ description: 'Total unusual items', examples: [11519000000] }),
    ),
    total_unusual_items_excluding_goodwill: Type.Optional(
      Type.Number({
        description: 'Total unusual items excluding goodwill',
        examples: [11519000000],
      }),
    ),
  },
  { ref: 'IncomeStatementItem_unusual_items', description: 'Unusual items information' },
)

export type IncomeStatementItemUnusualItems = Static<typeof IncomeStatementItemUnusualItemsSchema>

export const IncomeStatementItemDepreciationSchema = Type.Object(
  {
    reconciled_depreciation: Type.Optional(
      Type.Number({ description: 'Reconciled depreciation', examples: [11519000000] }),
    ),
  },
  { ref: 'IncomeStatementItem_depreciation', description: 'Depreciation information' },
)

export type IncomeStatementItemDepreciation = Static<typeof IncomeStatementItemDepreciationSchema>

export const IncomeStatementItemPretaxIncomeSchema = Type.Object(
  {
    pretax_income_value: Type.Optional(
      Type.Number({ description: 'Pretax income value', examples: [113736000000] }),
    ),
  },
  { ref: 'IncomeStatementItem_pretax_income', description: 'Pretax income information' },
)

export type IncomeStatementItemPretaxIncome = Static<typeof IncomeStatementItemPretaxIncomeSchema>

export const IncomeStatementItemSpecialIncomeChargesSchema = Type.Object(
  {
    special_income_charges_value: Type.Optional(
      Type.Number({ description: 'Special income charges value', examples: [113736000000] }),
    ),
  },
  {
    ref: 'IncomeStatementItem_special_income_charges',
    description: 'Special income charges information',
  },
)

export type IncomeStatementItemSpecialIncomeCharges = Static<
  typeof IncomeStatementItemSpecialIncomeChargesSchema
>

export const IncomeStatementItemSchema = Type.Object(
  {
    fiscal_date: Type.String({
      description: 'Date of fiscal period ending',
      examples: ['2023-09-30'],
    }),
    year: Type.Integer({ description: 'Fiscal year', examples: [2022] }),
    revenue: Type.Optional(IncomeStatementItemRevenueSchema),
    gross_profit: Type.Optional(IncomeStatementItemGrossProfitSchema),
    operating_income: Type.Optional(IncomeStatementItemOperatingIncomeSchema),
    net_income: Type.Optional(IncomeStatementItemNetIncomeSchema),
    earnings_per_share: Type.Optional(IncomeStatementItemEarningsPerShareSchema),
    expenses: Type.Optional(IncomeStatementItemExpensesSchema),
    interest_income_and_expense: Type.Optional(IncomeStatementItemInterestIncomeAndExpenseSchema),
    other_income_and_expenses: Type.Optional(IncomeStatementItemOtherIncomeAndExpensesSchema),
    taxes: Type.Optional(IncomeStatementItemTaxesSchema),
    depreciation_and_amortization: Type.Optional(
      IncomeStatementItemDepreciationAndAmortizationSchema,
    ),
    ebitda: Type.Optional(IncomeStatementItemEbitdaSchema),
    dividends_and_shares: Type.Optional(IncomeStatementItemDividendsAndSharesSchema),
    unusual_items: Type.Optional(IncomeStatementItemUnusualItemsSchema),
    depreciation: Type.Optional(IncomeStatementItemDepreciationSchema),
    pretax_income: Type.Optional(IncomeStatementItemPretaxIncomeSchema),
    special_income_charges: Type.Optional(IncomeStatementItemSpecialIncomeChargesSchema),
  },
  {
    ref: 'IncomeStatementItem',
    description: 'IncomeStatementItem represents a single income statement record',
  },
)

export type IncomeStatementItem = Static<typeof IncomeStatementItemSchema>

export const IndexSchema = Type.Object(
  {
    country: Type.Optional(Type.String()),
    currency: Type.Optional(Type.String()),
    exchange: Type.Optional(Type.String()),
    mic_code: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    symbol: Type.Optional(Type.String()),
  },
  { ref: 'Index', description: 'Indices info' },
)

export type Index = Static<typeof IndexSchema>

export const InstitutionalHolderItemSchema = Type.Object(
  {
    entity_name: Type.String({
      description: 'Refers to the legal name of the institution',
      examples: ['Vanguard Group Inc'],
    }),
    date_reported: Type.Optional(
      Type.String({ description: 'Refers to date reported', examples: ['2025-09-30'] }),
    ),
    shares: Type.Optional(
      Type.Integer({ description: 'Refers to the number of shares owned', examples: [1399427162] }),
    ),
    value: Type.Optional(
      Type.Integer({
        description:
          'Total value of shares owned, calculated by multiplying `shares` by the current price',
        examples: [388536977757],
      }),
    ),
    percent_held: Type.Optional(
      Type.Number({
        description:
          'Represents the percentage of shares outstanding that are owned by the financial institution',
        examples: [0.0947],
      }),
    ),
  },
  { ref: 'InstitutionalHolderItem' },
)

export type InstitutionalHolderItem = Static<typeof InstitutionalHolderItemSchema>

export const LastChangeResponseItemSchema = Type.Object(
  {
    symbol: Type.String({ description: 'Ticker of the company', examples: ['AAPL'] }),
    mic_code: Type.String({
      description: 'Market Identifier Code (MIC) under ISO 10383 standard',
      examples: ['XNAS'],
    }),
    last_change: Type.String({
      description: 'The date and time of last changes, in `2006-01-02 15:04:05` format',
      examples: ['2023-10-14 12:22:48'],
    }),
  },
  { ref: 'LastChangeResponseItem' },
)

export type LastChangeResponseItem = Static<typeof LastChangeResponseItemSchema>

export const MarketMoversResponseValueSchema = Type.Object(
  {
    symbol: Type.String({ description: 'The exchange symbol ticker', examples: ['BSET'] }),
    name: Type.String({
      description: 'The official name of the instrument',
      examples: ['Bassett Furniture Industries Inc'],
    }),
    exchange: Type.Optional(
      Type.String({ description: 'Exchange where instrument is traded', examples: ['NASDAQ'] }),
    ),
    mic_code: Type.Optional(
      Type.String({
        description: 'Market identifier code (MIC) under ISO 10383 standard',
        examples: ['XNAS'],
      }),
    ),
    datetime: Type.String({
      description: 'The last updated datetime timestamp',
      examples: ['2023-10-01 12:00:00Z'],
    }),
    last: Type.Number({
      description: 'The latest available price for the symbol today',
      examples: [17.25],
    }),
    high: Type.Number({ description: 'The highest price for the symbol today', examples: [18] }),
    low: Type.Number({ description: 'The lowest price for the symbol today', examples: [16.5] }),
    volume: Type.Integer({
      description: 'The trading volume of the symbol today',
      examples: [108297],
    }),
    change: Type.Number({
      description: 'The value of the change since the previous day',
      examples: [3.31],
    }),
    percent_change: Type.Number({
      description: 'The percentage change since the previous day',
      examples: [23.74462],
    }),
  },
  { ref: 'MarketMoversResponseValue' },
)

export type MarketMoversResponseValue = Static<typeof MarketMoversResponseValueSchema>

export const MarketMoversResponseBodySchema = Type.Object(
  {
    values: Type.Array(MarketMoversResponseValueSchema, { description: 'Market movers list' }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'MarketMoversResponseBody' },
)

export type MarketMoversResponseBody = Static<typeof MarketMoversResponseBodySchema>

export const MarketStateResponseItemSchema = Type.Object(
  {
    name: Type.String({ description: 'The full name of exchange', examples: ['NYSE'] }),
    code: Type.String({
      description: 'Market identifier code (MIC) under ISO 10383 standard',
      examples: ['XNYS'],
    }),
    country: Type.String({
      description: 'Country where the exchange is located',
      examples: ['United States'],
    }),
    is_market_open: Type.Boolean({
      description: 'Indicates if the market is currently open',
      examples: [true],
    }),
    time_after_open: Type.String({
      description:
        'Time after market opening in <code>HH:MM:SS</code> format; if currently closed - returns <code>00:00:00</code>',
      examples: ['02:39:03'],
    }),
    time_to_open: Type.String({
      description:
        'Time to market opening in <code>HH:MM:SS</code> format; if currently open - returns <code>00:00:00</code>',
      examples: ['00:00:00'],
    }),
    time_to_close: Type.String({
      description:
        'Time to market closing in <code>HH:MM:SS</code> format; if currently closed - returns <code>00:00:00</code>',
      examples: ['05:20:57'],
    }),
  },
  { ref: 'MarketStateResponseItem' },
)

export type MarketStateResponseItem = Static<typeof MarketStateResponseItemSchema>

export const MoneyMarketFundsListResponseListItemSchema = Type.Object(
  {
    symbol: Type.String({
      description: 'Fund symbol (ISIN or ticker)',
      examples: ['IE00BK8M8M59'],
    }),
    name: Type.String({
      description: 'Fund name',
      examples: ['BlackRock ICS Sterling Liquid Environmentally Aware Fund'],
    }),
    currency: Type.Optional(
      Type.String({ description: 'Currency in which the fund is denominated', examples: ['GBP'] }),
    ),
    share_class: Type.Optional(
      Type.String({ description: 'Share class', examples: ['Premier Dis'] }),
    ),
    fund_family: Type.Optional(
      Type.String({
        description: 'Investment company family that manages the fund',
        examples: ['BlackRock ICS'],
      }),
    ),
    fund_type: Type.Optional(
      Type.String({ description: 'Type of fund', examples: ['Short-Term Variable NAV'] }),
    ),
    regulatory_structure: Type.Optional(
      Type.String({ description: 'Regulatory structure', examples: ['UCITS'] }),
    ),
    domicile: Type.Optional(
      Type.String({
        description: 'Country of fund domicile (ISO 3166-1 alpha-2 code)',
        examples: ['IE'],
      }),
    ),
    issuing_company: Type.Optional(
      Type.String({
        description: 'Company that issues the fund',
        examples: ['BlackRock Asset Management Ireland Limited'],
      }),
    ),
  },
  { ref: 'MoneyMarketFundsListResponseListItem' },
)

export type MoneyMarketFundsListResponseListItem = Static<
  typeof MoneyMarketFundsListResponseListItemSchema
>

export const MoneyMarketFundsWorldResponseItemSummarySchema = Type.Object(
  {
    symbol: Type.Optional(
      Type.String({ description: 'Fund symbol (ISIN or ticker)', examples: ['0P0001JPU9'] }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Fund name',
        examples: ['BlackRock Institutional Cash Series Euro Ultra Short Bond Fund J (Acc) Shares'],
      }),
    ),
    currency: Type.Optional(
      Type.String({ description: 'Currency in which the fund is denominated', examples: ['EUR'] }),
    ),
    share_class: Type.Optional(
      Type.String({ description: 'Share class', examples: ['Class J Acc'] }),
    ),
    fund_type: Type.Optional(
      Type.String({ description: 'Type of fund', examples: ['Standard Variable NAV'] }),
    ),
    total_fund_size_millions: Type.Optional(
      Type.Number({ description: 'Total fund size in millions', examples: [6698.38961] }),
    ),
    daily_factor: Type.Optional(
      Type.Number({ description: 'Daily distribution factor', examples: [0] }),
    ),
    daily_liquidity_pct_nav: Type.Optional(
      Type.Number({ description: 'Daily liquid assets as a percentage of NAV', examples: [14.79] }),
    ),
    weekly_liquidity_pct_nav: Type.Optional(
      Type.Number({
        description: 'Weekly liquid assets as a percentage of NAV',
        examples: [21.27],
      }),
    ),
    wam_days: Type.Optional(
      Type.Integer({ description: 'Weighted average maturity in days', examples: [75] }),
    ),
    wal_days: Type.Optional(
      Type.Integer({ description: 'Weighted average life in days', examples: [233] }),
    ),
    daily_netflows: Type.Optional(
      Type.Number({ description: 'Daily net flows', examples: [-1589284.92] }),
    ),
    as_of_date: Type.Optional(
      Type.String({ description: 'Date the snapshot data is as of', examples: ['2026-05-26'] }),
    ),
    fund_overview: Type.Optional(
      Type.String({
        description: 'Fund overview text',
        examples: [
          'The Fund aims to generate income and a reasonable degree of liquidity consistent with low volatility of capital through a portfolio of high credit quality fixed income securities and money market instruments. The investment manager takes into account environmental, social and governance criteria when selecting investments.',
        ],
      }),
    ),
    nav: Type.Optional(Type.Number({ description: 'Net asset value' })),
    yield_1m: Type.Optional(Type.Number({ description: '1-month yield', examples: [0.0023] })),
    yield_3m: Type.Optional(Type.Number({ description: '3-month yield', examples: [0.0062] })),
    yield_6m: Type.Optional(Type.Number({ description: '6-month yield', examples: [0.0114] })),
    yield_1y: Type.Optional(Type.Number({ description: '1-year yield', examples: [0.0226] })),
  },
  {
    ref: 'MoneyMarketFundsWorldResponseItem_summary',
    description: 'Fund identity and screener metrics',
  },
)

export type MoneyMarketFundsWorldResponseItemSummary = Static<
  typeof MoneyMarketFundsWorldResponseItemSummarySchema
>

export const MoneyMarketFundsWorldResponseItemSchema = Type.Object(
  {
    summary: MoneyMarketFundsWorldResponseItemSummarySchema,
    key_facts: Type.Optional(
      Type.Record(Type.String(), Type.Object({}), {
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
      }),
    ),
    risk_indicator: Type.Optional(
      Type.Record(Type.String(), Type.Object({}), {
        description: 'Risk indicator details. Contents vary by fund and source document.',
        examples: [{ label: 'Lower Risk', scale_max: 7, value: 1 }],
      }),
    ),
    key_risks: Type.Optional(
      Type.Array(Type.String(), {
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
      }),
    ),
  },
  { ref: 'MoneyMarketFundsWorldResponseItem' },
)

export type MoneyMarketFundsWorldResponseItem = Static<
  typeof MoneyMarketFundsWorldResponseItemSchema
>

export const MutualFundsListResponseListItemSchema = Type.Object(
  {
    symbol: Type.String({ description: 'Fund symbol ticker', examples: ['0P0001LCQ3'] }),
    name: Type.String({ description: 'Fund name', examples: ['JNL Small Cap Index Fund (I)'] }),
    country: Type.String({
      description: 'Country of fund incorporation',
      examples: ['United States'],
    }),
    fund_family: Type.String({
      description: 'Investment company that manages the fund',
      examples: ['Jackson National'],
    }),
    fund_type: Type.String({ description: 'Type of fund', examples: ['Small Blend'] }),
    performance_rating: Type.Optional(
      Type.Integer({ description: 'Performance rating from `0` to `5`', examples: [2] }),
    ),
    risk_rating: Type.Optional(
      Type.Integer({ description: 'Risk rating from `0` to `5`', examples: [4] }),
    ),
    currency: Type.String({
      description: 'Currency code in which the fund is denominated',
      examples: ['USD'],
    }),
    exchange: Type.String({
      description: 'Exchange name where the fund is listed',
      examples: ['OTC'],
    }),
    mic_code: Type.String({
      description: 'Market identifier code (MIC) under ISO 10383 standard',
      examples: ['OTCM'],
    }),
  },
  { ref: 'MutualFundsListResponseListItem' },
)

export type MutualFundsListResponseListItem = Static<typeof MutualFundsListResponseListItemSchema>

export const OptionSideSchema = Type.Object(
  {
    ask: Type.Optional(Type.Number()),
    bid: Type.Optional(Type.Number()),
    change: Type.Optional(Type.Number()),
    contract_name: Type.Optional(Type.String()),
    implied_volatility: Type.Optional(Type.Number()),
    in_the_money: Type.Optional(Type.Boolean()),
    last_price: Type.Optional(Type.Number()),
    last_trade_date: Type.Optional(Type.String()),
    open_interest: Type.Optional(Type.Integer()),
    option_id: Type.Optional(Type.String()),
    percent_change: Type.Optional(Type.Number()),
    strike: Type.Optional(Type.Number()),
    volume: Type.Optional(Type.Integer()),
  },
  { ref: 'OptionSide' },
)

export type OptionSide = Static<typeof OptionSideSchema>

export const PressReleaseSchema = Type.Object(
  {
    id: Type.String({
      description: 'Press release unique identifier',
      examples: ['20251201SF35699'],
    }),
    datetime: Type.String({
      description: 'Press release date in ISO 8601 format',
      examples: ['2021-11-12T11:21:00+01:00'],
    }),
    title: Type.String({
      description: 'Press release title',
      examples: [
        'NVIDIA and Synopsys Announce Strategic Partnership to Revolutionize Engineering and Design',
      ],
    }),
    body: Type.String({
      description: 'Press release body in html format',
      examples: [
        '&lt;b&gt;Key Highlights&lt;/b&gt;&lt;ul&gt;&lt;li&gt;Multi-year collaboration spans NVIDIA CUDA accelerated computing, agentic and physical AI, and Omniverse digital twins to achieve simulation speed and scale previously unattainable through traditional CPU computing – opening new market opportunities across engineering.&lt;/li&gt;&lt;li&gt;To further adoption of GPU-accelerated engineering solutions, the companies will collaborate in engineering and marketing activities.&lt;/li&gt;&lt;li&gt;NVIDIA invested $2 billion in Synopsys common stock.&lt;/li&gt;&lt;/ul&gt;...',
      ],
    }),
    style: Type.Optional(
      Type.String({
        description: 'Custom style applied to the release',
        examples: ['/* Style Definitions */ ...'],
      }),
    ),
    language: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Press release language codes',
        examples: [['en', 'en-US']],
      }),
    ),
  },
  { ref: 'PressRelease' },
)

export type PressRelease = Static<typeof PressReleaseSchema>

export const PressReleasePaginationSchema = Type.Object(
  {
    current_page: Type.Integer({ description: 'Current page number', examples: [1] }),
    per_page: Type.Integer({ description: 'Number of press releases per page', examples: [10] }),
  },
  {
    ref: 'PressReleasePagination',
    description:
      'PressReleasePagination describes the page a press releases response was taken from. It is both the\nupstream wire shape and the documented response block, so the two cannot drift apart.',
  },
)

export type PressReleasePagination = Static<typeof PressReleasePaginationSchema>

export const GetMutualFundsWorld200ResponseMutualFundCompositionMajorMarketSectorsInnerSchema =
  Type.Object(
    {
      sector: Type.Optional(
        Type.String({
          description: 'Sector category of a fund exposure',
          examples: ['Industrials'],
        }),
      ),
      weight: Type.Optional(
        Type.Number({ description: 'Weight of a fund exposure in a sector', examples: [0.1742] }),
      ),
    },
    { ref: 'GetMutualFundsWorld_200_response_mutual_fund_composition_major_market_sectors_inner' },
  )

export type GetMutualFundsWorld200ResponseMutualFundCompositionMajorMarketSectorsInner = Static<
  typeof GetMutualFundsWorld200ResponseMutualFundCompositionMajorMarketSectorsInnerSchema
>

export const GetMutualFundsWorld200ResponseMutualFundCompositionAssetAllocationSchema = Type.Object(
  {
    cash: Type.Optional(
      Type.Number({
        description: 'Percentage of overall portfolio composition in cash',
        examples: [0.0043],
      }),
    ),
    stocks: Type.Optional(
      Type.Number({
        description: 'Percentage of overall portfolio composition in stocks',
        examples: [0.9956],
      }),
    ),
    preferred_stocks: Type.Optional(
      Type.Number({
        description: 'Percentage of overall portfolio composition in preferred stocks',
        examples: [0],
      }),
    ),
    convertables: Type.Optional(
      Type.Number({
        description: 'Percentage of overall portfolio composition in convertable securities',
        examples: [0],
      }),
    ),
    bonds: Type.Optional(
      Type.Number({
        description: 'Percentage of overall portfolio composition in bond',
        examples: [0],
      }),
    ),
    others: Type.Optional(
      Type.Number({
        description: 'Percentage of overall portfolio composition in other forms of holding',
        examples: [0],
      }),
    ),
  },
  {
    ref: 'GetMutualFundsWorld_200_response_mutual_fund_composition_asset_allocation',
    description:
      'Asset allocation of the fund by different asset classes and their respective weights',
  },
)

export type GetMutualFundsWorld200ResponseMutualFundCompositionAssetAllocation = Static<
  typeof GetMutualFundsWorld200ResponseMutualFundCompositionAssetAllocationSchema
>

export const GetMutualFundsWorld200ResponseMutualFundCompositionTopHoldingsInnerSchema =
  Type.Object(
    {
      symbol: Type.Optional(
        Type.String({ description: 'Symbol ticker of a holding instrument', examples: ['BBWI'] }),
      ),
      name: Type.Optional(
        Type.String({
          description: 'Name of a holding instrument',
          examples: ['Bath & Body Works Inc'],
        }),
      ),
      exchange: Type.Optional(
        Type.String({ description: 'Exchange where instrument is traded', examples: ['NASDAQ'] }),
      ),
      mic_code: Type.Optional(
        Type.String({
          description: 'Market Identifier Code (MIC) under ISO 10383 standard',
          examples: ['XNAS'],
        }),
      ),
      weight: Type.Optional(
        Type.Number({
          description: 'Weight of a holding instrument in overall portfolio composition',
          examples: [0.00624],
        }),
      ),
    },
    { ref: 'GetMutualFundsWorld_200_response_mutual_fund_composition_top_holdings_inner' },
  )

export type GetMutualFundsWorld200ResponseMutualFundCompositionTopHoldingsInner = Static<
  typeof GetMutualFundsWorld200ResponseMutualFundCompositionTopHoldingsInnerSchema
>

export const GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownAverageMaturitySchema =
  Type.Object(
    {
      fund: Type.Optional(
        Type.Number({ description: 'Average maturity of bond holding of a fund' }),
      ),
      category: Type.Optional(
        Type.Number({
          description: 'Average maturity of bond holding of funds in the same category',
          examples: [1.97],
        }),
      ),
    },
    {
      ref: 'GetMutualFundsWorld_200_response_mutual_fund_composition_bond_breakdown_average_maturity',
      description: 'Average maturity of bond holdings for the fund and its category',
    },
  )

export type GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownAverageMaturity =
  Static<
    typeof GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownAverageMaturitySchema
  >

export const GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownAverageDurationSchema =
  Type.Object(
    {
      fund: Type.Optional(
        Type.Number({ description: 'Average duration of bond holding of a fund' }),
      ),
      category: Type.Optional(
        Type.Number({
          description: 'Average duration of bond holding of funds in the same category',
          examples: [1.64],
        }),
      ),
    },
    {
      ref: 'GetMutualFundsWorld_200_response_mutual_fund_composition_bond_breakdown_average_duration',
      description: 'Average duration of bond holdings for the fund and its category',
    },
  )

export type GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownAverageDuration =
  Static<
    typeof GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownAverageDurationSchema
  >

export const GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownCreditQualityInnerSchema =
  Type.Object(
    {
      grade: Type.Optional(
        Type.String({
          description: 'Rating of bond holding of a fund from AAA to below B',
          examples: ['U.S. Government'],
        }),
      ),
      weight: Type.Optional(
        Type.Number({ description: 'Weight of bond holding in fund portfolio', examples: [0] }),
      ),
    },
    {
      ref: 'GetMutualFundsWorld_200_response_mutual_fund_composition_bond_breakdown_credit_quality_inner',
    },
  )

export type GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownCreditQualityInner =
  Static<
    typeof GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownCreditQualityInnerSchema
  >

export const GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownSchema = Type.Object(
  {
    average_maturity: Type.Optional(
      GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownAverageMaturitySchema,
    ),
    average_duration: Type.Optional(
      GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownAverageDurationSchema,
    ),
    credit_quality: Type.Optional(
      Type.Array(
        GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownCreditQualityInnerSchema,
        {
          description:
            'Breakdown of the fund’s bond holdings by credit rating and their respective portfolio weights',
        },
      ),
    ),
  },
  {
    ref: 'GetMutualFundsWorld_200_response_mutual_fund_composition_bond_breakdown',
    description: 'Breakdown of the fund’s bond holdings by maturity, duration, and credit quality',
  },
)

export type GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdown = Static<
  typeof GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownSchema
>

export const ResponseMutualFundWorldCompositionSchema = Type.Object(
  {
    major_market_sectors: Type.Optional(
      Type.Array(GetMutualFundsWorld200ResponseMutualFundCompositionMajorMarketSectorsInnerSchema, {
        description:
          'Breakdown of the fund’s portfolio by major industry sectors and their respective weights',
      }),
    ),
    asset_allocation: Type.Optional(
      GetMutualFundsWorld200ResponseMutualFundCompositionAssetAllocationSchema,
    ),
    top_holdings: Type.Optional(
      Type.Array(GetMutualFundsWorld200ResponseMutualFundCompositionTopHoldingsInnerSchema, {
        description:
          'Top holdings of the fund with their respective weights in the overall portfolio composition',
      }),
    ),
    bond_breakdown: Type.Optional(
      GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownSchema,
    ),
  },
  { ref: 'ResponseMutualFundWorldComposition', description: 'Mutual fund composition' },
)

export type ResponseMutualFundWorldComposition = Static<
  typeof ResponseMutualFundWorldCompositionSchema
>

export const GetMutualFundsWorld200ResponseMutualFundPerformanceTrailingReturnsInnerSchema =
  Type.Object(
    {
      period: Type.Optional(
        Type.String({ description: 'Period of trailing returns', examples: ['ytd'] }),
      ),
      share_class_return: Type.Optional(
        Type.Number({
          description: 'Fund returns (%) generated over a given period',
          examples: [-0.02986],
        }),
      ),
      category_return: Type.Optional(
        Type.Number({
          description: 'Same category average returns (%) generated over a given period',
          examples: [0.2019],
        }),
      ),
      rank_in_category: Type.Optional(
        Type.Integer({
          description: 'Rank of a fund in category by total returns',
          examples: [76],
        }),
      ),
    },
    { ref: 'GetMutualFundsWorld_200_response_mutual_fund_performance_trailing_returns_inner' },
  )

export type GetMutualFundsWorld200ResponseMutualFundPerformanceTrailingReturnsInner = Static<
  typeof GetMutualFundsWorld200ResponseMutualFundPerformanceTrailingReturnsInnerSchema
>

export const GetMutualFundsWorld200ResponseMutualFundPerformanceAnnualTotalReturnsInnerSchema =
  Type.Object(
    {
      year: Type.Optional(Type.Integer({ description: 'Year of total returns', examples: [2024] })),
      share_class_return: Type.Optional(
        Type.Number({
          description: 'Fund total returns (%) generated over a given year',
          examples: [0.08546],
        }),
      ),
      category_return: Type.Optional(
        Type.Number({
          description: 'Same category average total returns (%) generated over a given year',
          examples: [0.1119],
        }),
      ),
    },
    { ref: 'GetMutualFundsWorld_200_response_mutual_fund_performance_annual_total_returns_inner' },
  )

export type GetMutualFundsWorld200ResponseMutualFundPerformanceAnnualTotalReturnsInner = Static<
  typeof GetMutualFundsWorld200ResponseMutualFundPerformanceAnnualTotalReturnsInnerSchema
>

export const GetMutualFundsWorld200ResponseMutualFundPerformanceQuarterlyTotalReturnsInnerSchema =
  Type.Object(
    {
      year: Type.Optional(
        Type.Integer({ description: 'Year of a fund quarter return', examples: [2024] }),
      ),
      q1: Type.Optional(
        Type.Number({
          description: 'Total return (%) of a fund in the first quarter',
          examples: [0.02358],
        }),
      ),
      q2: Type.Optional(
        Type.Number({
          description: 'Total return (%) of a fund in the second quarter',
          examples: [-0.03071],
        }),
      ),
      q3: Type.Optional(
        Type.Number({
          description: 'Total return (%) of a fund in the third quarter',
          examples: [0.10099],
        }),
      ),
      q4: Type.Optional(
        Type.Number({
          description: 'Total return (%) of a fund in the fourth quarter',
          examples: [-0.00629],
        }),
      ),
    },
    {
      ref: 'GetMutualFundsWorld_200_response_mutual_fund_performance_quarterly_total_returns_inner',
    },
  )

export type GetMutualFundsWorld200ResponseMutualFundPerformanceQuarterlyTotalReturnsInner = Static<
  typeof GetMutualFundsWorld200ResponseMutualFundPerformanceQuarterlyTotalReturnsInnerSchema
>

export const GetMutualFundsWorld200ResponseMutualFundPerformanceLoadAdjustedReturnInnerSchema =
  Type.Object(
    {
      period: Type.Optional(
        Type.String({ description: 'Period of a load adjusted return', examples: ['1_year'] }),
      ),
      return: Type.Optional(
        Type.Number({
          description:
            "Actual return (%) an investor sees after accounting for fees and sales charges are deducted from a mutual fund's performance",
          examples: [0.06139],
        }),
      ),
    },
    { ref: 'GetMutualFundsWorld_200_response_mutual_fund_performance_load_adjusted_return_inner' },
  )

export type GetMutualFundsWorld200ResponseMutualFundPerformanceLoadAdjustedReturnInner = Static<
  typeof GetMutualFundsWorld200ResponseMutualFundPerformanceLoadAdjustedReturnInnerSchema
>

export const ResponseMutualFundWorldPerformanceSchema = Type.Object(
  {
    trailing_returns: Type.Optional(
      Type.Array(GetMutualFundsWorld200ResponseMutualFundPerformanceTrailingReturnsInnerSchema, {
        description: 'Trailing returns of the fund',
      }),
    ),
    annual_total_returns: Type.Optional(
      Type.Array(GetMutualFundsWorld200ResponseMutualFundPerformanceAnnualTotalReturnsInnerSchema, {
        description: 'Annual total returns of the fund',
      }),
    ),
    quarterly_total_returns: Type.Optional(
      Type.Array(
        GetMutualFundsWorld200ResponseMutualFundPerformanceQuarterlyTotalReturnsInnerSchema,
        { description: 'Quarterly total returns of the fund' },
      ),
    ),
    load_adjusted_return: Type.Optional(
      Type.Array(GetMutualFundsWorld200ResponseMutualFundPerformanceLoadAdjustedReturnInnerSchema, {
        description: 'Load adjusted return of the fund',
      }),
    ),
  },
  {
    ref: 'ResponseMutualFundWorldPerformance',
    description: 'Detailed performance of a mutual fund',
  },
)

export type ResponseMutualFundWorldPerformance = Static<
  typeof ResponseMutualFundWorldPerformanceSchema
>

export const GetMutualFundsWorld200ResponseMutualFundPurchaseInfoExpensesSchema = Type.Object(
  {
    expense_ratio_gross: Type.Optional(
      Type.Number({ description: 'Cost of investing in a mutual fund', examples: [0.0022] }),
    ),
    expense_ratio_net: Type.Optional(
      Type.Number({
        description:
          "Percentage of mutual fund assets steered toward a fund's operating expenses and fund management fees",
        examples: [0.001],
      }),
    ),
  },
  {
    ref: 'GetMutualFundsWorld_200_response_mutual_fund_purchase_info_expenses',
    description:
      'Costs associated with investing in the mutual fund, including gross and net expense ratios',
  },
)

export type GetMutualFundsWorld200ResponseMutualFundPurchaseInfoExpenses = Static<
  typeof GetMutualFundsWorld200ResponseMutualFundPurchaseInfoExpensesSchema
>

export const GetMutualFundsWorld200ResponseMutualFundPurchaseInfoMinimumsSchema = Type.Object(
  {
    initial_investment: Type.Optional(
      Type.Integer({ description: 'Investment minimum', examples: [0] }),
    ),
    additional_investment: Type.Optional(
      Type.Integer({ description: 'Minimum amount of additional investment', examples: [0] }),
    ),
    initial_ira_investment: Type.Optional(
      Type.Integer({ description: 'Investment minimum for IRA' }),
    ),
    additional_ira_investment: Type.Optional(
      Type.Integer({ description: 'Minimum amount of additional investment for IRA' }),
    ),
  },
  {
    ref: 'GetMutualFundsWorld_200_response_mutual_fund_purchase_info_minimums',
    description:
      'Minimum investment amounts required to purchase or add to the mutual fund, including IRA minimums',
  },
)

export type GetMutualFundsWorld200ResponseMutualFundPurchaseInfoMinimums = Static<
  typeof GetMutualFundsWorld200ResponseMutualFundPurchaseInfoMinimumsSchema
>

export const GetMutualFundsWorld200ResponseMutualFundPurchaseInfoPricingSchema = Type.Object(
  {
    nav: Type.Optional(
      Type.Number({
        description: 'Net Asset Value: fund value minus liabilities',
        examples: [10.09],
      }),
    ),
    '12_month_low': Type.Optional(
      Type.Number({
        description: 'Lowest price of the fund over the last year',
        examples: [9.630000114441],
      }),
    ),
    '12_month_high': Type.Optional(
      Type.Number({
        description: 'Highest price of the fund over the last year',
        examples: [12.10000038147],
      }),
    ),
    last_month: Type.Optional(
      Type.Number({
        description: 'Fund price at the end of the last month',
        examples: [11.050000190735],
      }),
    ),
  },
  {
    ref: 'GetMutualFundsWorld_200_response_mutual_fund_purchase_info_pricing',
    description: 'Pricing information for the mutual fund',
  },
)

export type GetMutualFundsWorld200ResponseMutualFundPurchaseInfoPricing = Static<
  typeof GetMutualFundsWorld200ResponseMutualFundPurchaseInfoPricingSchema
>

export const ResponseMutualFundWorldPurchaseInfoSchema = Type.Object(
  {
    expenses: Type.Optional(GetMutualFundsWorld200ResponseMutualFundPurchaseInfoExpensesSchema),
    minimums: Type.Optional(GetMutualFundsWorld200ResponseMutualFundPurchaseInfoMinimumsSchema),
    pricing: Type.Optional(GetMutualFundsWorld200ResponseMutualFundPurchaseInfoPricingSchema),
    brokerages: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of brokerages where mutual fund can be purchased',
        examples: [[]],
      }),
    ),
  },
  {
    ref: 'ResponseMutualFundWorldPurchaseInfo',
    description: 'Purchase information for the mutual fund',
  },
)

export type ResponseMutualFundWorldPurchaseInfo = Static<
  typeof ResponseMutualFundWorldPurchaseInfoSchema
>

export const ResponseMutualFundWorldRatingsSchema = Type.Object(
  {
    performance_rating: Type.Optional(
      Type.Integer({ description: 'Performance rating from 0 to 5', examples: [2] }),
    ),
    risk_rating: Type.Optional(
      Type.Integer({ description: 'Risk rating from 0 to 5', examples: [4] }),
    ),
    return_rating: Type.Optional(
      Type.Integer({ description: 'Return rating from 0 to 5', examples: [0] }),
    ),
  },
  { ref: 'ResponseMutualFundWorldRatings', description: 'Ratings of a mutual fund' },
)

export type ResponseMutualFundWorldRatings = Static<typeof ResponseMutualFundWorldRatingsSchema>

export const GetMutualFundsWorld200ResponseMutualFundRiskVolatilityMeasuresInnerSchema =
  Type.Object(
    {
      period: Type.Optional(
        Type.String({ description: 'Period of a measure', examples: ['3_year'] }),
      ),
      alpha: Type.Optional(
        Type.Number({ description: 'Alpha score of a fund', examples: [-9.12] }),
      ),
      alpha_category: Type.Optional(
        Type.Number({
          description: "Average alpha score of a fund's category",
          examples: [-0.0939],
        }),
      ),
      beta: Type.Optional(Type.Number({ description: 'Beta score of a fund', examples: [1] })),
      beta_category: Type.Optional(
        Type.Number({ description: "Average beta score of a fund's category", examples: [0.0126] }),
      ),
      mean_annual_return: Type.Optional(
        Type.Number({ description: 'Mean annual return of a fund', examples: [0.45] }),
      ),
      mean_annual_return_category: Type.Optional(
        Type.Number({
          description: "Average mean annual return of a fund's category",
          examples: [0.0117],
        }),
      ),
      r_squared: Type.Optional(
        Type.Number({ description: 'R-squared metric of a fund', examples: [69] }),
      ),
      r_squared_category: Type.Optional(
        Type.Number({
          description: "Average r-squared metric of a fund's category",
          examples: [0.8309],
        }),
      ),
      std: Type.Optional(
        Type.Number({ description: 'Standard deviation of a fund', examples: [23.15] }),
      ),
      std_category: Type.Optional(
        Type.Number({
          description: "Average standard deviation of a fund's category",
          examples: [0.2554],
        }),
      ),
      sharpe_ratio: Type.Optional(
        Type.Number({ description: 'Sharpe ratio of a fund', examples: [0.04] }),
      ),
      sharpe_ratio_category: Type.Optional(
        Type.Number({
          description: "Average sharpe ratio of a fund's category",
          examples: [0.005],
        }),
      ),
      treynor_ratio: Type.Optional(
        Type.Number({ description: 'Treynor ratio of a fund', examples: [-1.41] }),
      ),
      treynor_ratio_category: Type.Optional(
        Type.Number({
          description: "Average treynor ratio of a fund's category",
          examples: [0.0806],
        }),
      ),
    },
    { ref: 'GetMutualFundsWorld_200_response_mutual_fund_risk_volatility_measures_inner' },
  )

export type GetMutualFundsWorld200ResponseMutualFundRiskVolatilityMeasuresInner = Static<
  typeof GetMutualFundsWorld200ResponseMutualFundRiskVolatilityMeasuresInnerSchema
>

export const GetMutualFundsWorld200ResponseMutualFundRiskValuationMetricsSchema = Type.Object(
  {
    price_to_earnings: Type.Optional(
      Type.Number({ description: 'Fund price to earnings metric', examples: [0.05695] }),
    ),
    price_to_earnings_category: Type.Optional(
      Type.Number({
        description: 'Average price to earnings metric of funds in the same category',
        examples: [20.63],
      }),
    ),
    price_to_book: Type.Optional(
      Type.Number({ description: 'Fund price to book metric', examples: [0.55626] }),
    ),
    price_to_book_category: Type.Optional(
      Type.Number({
        description: 'Average price to book metric of funds in the same category',
        examples: [2.87],
      }),
    ),
    price_to_sales: Type.Optional(
      Type.Number({ description: 'Fund price to sales metric', examples: [0.97803] }),
    ),
    price_to_sales_category: Type.Optional(
      Type.Number({
        description: 'Average price to sales metric of funds in the same category',
        examples: [1.34],
      }),
    ),
    price_to_cashflow: Type.Optional(
      Type.Number({ description: 'Fund price to cashflow metric', examples: [0.10564] }),
    ),
    price_to_cashflow_category: Type.Optional(
      Type.Number({
        description: 'Average price to cashflow metric of funds in the same category',
        examples: [11.81],
      }),
    ),
    median_market_capitalization: Type.Optional(
      Type.Integer({ description: 'Median market capitalization of a fund', examples: [2965] }),
    ),
    median_market_capitalization_category: Type.Optional(
      Type.Integer({
        description: 'Median market capitalization of funds in the same category',
        examples: [4925],
      }),
    ),
    '3_year_earnings_growth': Type.Optional(
      Type.Number({ description: 'Earnings growth over the last three years', examples: [16.32] }),
    ),
    '3_year_earnings_growths_category': Type.Optional(
      Type.Number({
        description: 'Earnings growth over the last three years of funds in the same category',
        examples: [10.55],
      }),
    ),
  },
  {
    ref: 'GetMutualFundsWorld_200_response_mutual_fund_risk_valuation_metrics',
    description: 'Valuation ratios and metrics of the fund and its category',
  },
)

export type GetMutualFundsWorld200ResponseMutualFundRiskValuationMetrics = Static<
  typeof GetMutualFundsWorld200ResponseMutualFundRiskValuationMetricsSchema
>

export const ResponseMutualFundWorldRiskSchema = Type.Object(
  {
    volatility_measures: Type.Optional(
      Type.Array(GetMutualFundsWorld200ResponseMutualFundRiskVolatilityMeasuresInnerSchema, {
        description: 'Volatility statistics of the fund',
      }),
    ),
    valuation_metrics: Type.Optional(
      GetMutualFundsWorld200ResponseMutualFundRiskValuationMetricsSchema,
    ),
  },
  {
    ref: 'ResponseMutualFundWorldRisk',
    description:
      'Risk and volatility statistics of the fund and its category over different periods',
  },
)

export type ResponseMutualFundWorldRisk = Static<typeof ResponseMutualFundWorldRiskSchema>

export const GetMutualFundsWorld200ResponseMutualFundSummaryPeopleInnerSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Manager name', examples: ['John Doe'] })),
    tenure_since: Type.Optional(
      Type.String({ description: 'Manager tenuring date', examples: ['2018-01-01'] }),
    ),
  },
  { ref: 'GetMutualFundsWorld_200_response_mutual_fund_summary_people_inner' },
)

export type GetMutualFundsWorld200ResponseMutualFundSummaryPeopleInner = Static<
  typeof GetMutualFundsWorld200ResponseMutualFundSummaryPeopleInnerSchema
>

export const ResponseMutualFundWorldSummarySchema = Type.Object(
  {
    symbol: Type.Optional(
      Type.String({
        description: 'All available fund types segmented by country',
        examples: ['0P0001LCQ3'],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Fund name', examples: ['JNL Small Cap Index Fund (I)'] }),
    ),
    fund_family: Type.Optional(
      Type.String({
        description: 'Investment company that manages the fund',
        examples: ['Jackson National'],
      }),
    ),
    fund_type: Type.Optional(
      Type.String({ description: 'Type of the fund', examples: ['Small Blend'] }),
    ),
    currency: Type.Optional(
      Type.String({ description: 'Currency of fund price', examples: ['USD'] }),
    ),
    share_class_inception_date: Type.Optional(
      Type.String({
        description:
          'The date from which the fund started operations and the returns are calculated',
        examples: ['2021-04-26'],
      }),
    ),
    ytd_return: Type.Optional(
      Type.Number({
        description:
          'Percentage of profit of the fund since the first trading day of the current calendar year',
        examples: [-0.02986],
      }),
    ),
    expense_ratio_net: Type.Optional(
      Type.Number({
        description:
          "Percentage of mutual fund assets steered toward a fund's operating expenses and fund management fees",
        examples: [0.001],
      }),
    ),
    yield: Type.Optional(
      Type.Number({
        description:
          "Income returned to its investors through interest and dividends generated by the fund's investments",
        examples: [0],
      }),
    ),
    nav: Type.Optional(
      Type.Number({
        description: 'Net Asset Value: fund value minus liabilities',
        examples: [10.09],
      }),
    ),
    min_investment: Type.Optional(
      Type.Integer({ description: 'Investment minimum', examples: [0] }),
    ),
    turnover_rate: Type.Optional(
      Type.Number({
        description:
          'Percentage rate at which mutual fund replaces its holdings on investment every year',
        examples: [0.32],
      }),
    ),
    net_assets: Type.Optional(
      Type.Integer({
        description: 'Total assets of a fund minus its total liabilities',
        examples: [2400762112],
      }),
    ),
    overview: Type.Optional(
      Type.String({
        description: 'Description of the fund',
        examples: ['The fund invests, normally, at least 80% of its assets in the stocks...'],
      }),
    ),
    people: Type.Optional(
      Type.Array(GetMutualFundsWorld200ResponseMutualFundSummaryPeopleInnerSchema, {
        description: 'Information about the fund’s managers',
      }),
    ),
  },
  { ref: 'ResponseMutualFundWorldSummary', description: 'A brief summary of a mutual fund' },
)

export type ResponseMutualFundWorldSummary = Static<typeof ResponseMutualFundWorldSummarySchema>

export const GetMutualFundsWorld200ResponseMutualFundSustainabilityCorporateEsgPillarsSchema =
  Type.Object(
    {
      environmental: Type.Optional(
        Type.Number({ description: 'ESG environmental score', examples: [3.73] }),
      ),
      social: Type.Optional(Type.Number({ description: 'ESG social score', examples: [10.44] })),
      governance: Type.Optional(
        Type.Number({ description: 'ESG governance score', examples: [7.86] }),
      ),
    },
    {
      ref: 'GetMutualFundsWorld_200_response_mutual_fund_sustainability_corporate_esg_pillars',
      description: 'Corporate ESG pillars',
    },
  )

export type GetMutualFundsWorld200ResponseMutualFundSustainabilityCorporateEsgPillars = Static<
  typeof GetMutualFundsWorld200ResponseMutualFundSustainabilityCorporateEsgPillarsSchema
>

export const ResponseMutualFundWorldSustainabilitySchema = Type.Object(
  {
    score: Type.Optional(
      Type.Integer({
        description:
          'Sustainability score: asset-weighted average of normalized company-level ESG Scores for the covered holdings in the portfolio from `0` to `100`',
        examples: [22],
      }),
    ),
    corporate_esg_pillars: Type.Optional(
      GetMutualFundsWorld200ResponseMutualFundSustainabilityCorporateEsgPillarsSchema,
    ),
    sustainable_investment: Type.Optional(
      Type.Boolean({
        description:
          'Indication that the fund discloses in their prospectus that they employ socially responsible or ESG principles in their investment selection processes',
        examples: [false],
      }),
    ),
    corporate_aum: Type.Optional(
      Type.Number({
        description: 'Percentage of AUM used to calculate sustainability score',
        examples: [0.99486],
      }),
    ),
  },
  {
    ref: 'ResponseMutualFundWorldSustainability',
    description:
      'Sustainability score and ESG (Environmental, Social, Governance) metrics for the fund',
  },
)

export type ResponseMutualFundWorldSustainability = Static<
  typeof ResponseMutualFundWorldSustainabilitySchema
>

export const ResponseSanctionItemListSchema = Type.Object(
  {
    name: Type.String({ description: 'The sanction list name', examples: ['SDN List'] }),
    published_at: Type.Optional(
      Type.String({
        description: 'The sanction published date in the current sanctions list',
        examples: ['2024-10-30'],
      }),
    ),
  },
  { ref: 'ResponseSanctionItemList' },
)

export type ResponseSanctionItemList = Static<typeof ResponseSanctionItemListSchema>

export const ResponseSanctionItemSchema = Type.Object(
  {
    source: Type.String({ description: 'The sanction source', examples: ['ofac'] }),
    program: Type.String({ description: 'The sanction program', examples: ['RUSSIA-EO14024'] }),
    notes: Type.String({ description: 'Notes for the sanction', examples: ['Block'] }),
    lists: Type.Array(ResponseSanctionItemListSchema, { description: 'Sanction lists' }),
  },
  { ref: 'ResponseSanctionItem' },
)

export type ResponseSanctionItem = Static<typeof ResponseSanctionItemSchema>

export const ResponseSanctionedEntitiySchema = Type.Object(
  {
    symbol: Type.String({ description: 'The instrument symbol ticker', examples: ['LOKESHMACH'] }),
    name: Type.String({ description: 'The instrument name', examples: ['Lokesh Machines Ltd.'] }),
    mic_code: Type.String({
      description: 'Market Identifier Code (MIC) under ISO 10383 standard',
      examples: ['NSE'],
    }),
    country: Type.String({ description: 'Country name', examples: ['India'] }),
    sanction: ResponseSanctionItemSchema,
  },
  { ref: 'ResponseSanctionedEntitiy' },
)

export type ResponseSanctionedEntitiy = Static<typeof ResponseSanctionedEntitiySchema>

export const SplitsCalendarResponseItemSchema = Type.Object(
  {
    date: Type.String({ description: 'Stands for the split date', examples: ['1987-06-16'] }),
    symbol: Type.Optional(
      Type.String({ description: 'Ticker of the company', examples: ['AAPL'] }),
    ),
    mic_code: Type.Optional(
      Type.String({
        description: 'Market Identifier Code (MIC) under ISO 10383 standard',
        examples: ['XNGS'],
      }),
    ),
    exchange: Type.Optional(
      Type.String({
        description: 'Exchange name where the company is listed',
        examples: ['NASDAQ'],
      }),
    ),
    description: Type.String({
      description: 'Specification of the split event',
      examples: ['2-for-1 split'],
    }),
    ratio: Type.Number({
      description:
        "The ratio by which the number of a company's outstanding shares of stock are increased following a stock split. For example, a `4-for-1 split` results in four times as many outstanding shares, with each share selling at one forth of its pre-split price",
      examples: [0.5],
    }),
    from_factor: Type.Number({ description: 'From factor of the split', examples: [2] }),
    to_factor: Type.Number({ description: 'To factor of the split', examples: [1] }),
  },
  { ref: 'SplitsCalendarResponseItem', description: 'List of stock splits' },
)

export type SplitsCalendarResponseItem = Static<typeof SplitsCalendarResponseItemSchema>

export const StockExchangeSchema = Type.Object(
  { country: Type.Optional(Type.String()), name: Type.Optional(Type.String()) },
  { ref: 'StockExchange', description: 'Stock info' },
)

export type StockExchange = Static<typeof StockExchangeSchema>

export const StocksResponseItemSchema = Type.Object(
  {
    symbol: Type.String({ description: 'Instrument symbol (ticker)', examples: ['AAPL'] }),
    name: Type.String({ description: 'Full name of instrument', examples: ['Apple Inc'] }),
    currency: Type.String({
      description: 'Currency of the instrument according to the ISO 4217 standard',
      examples: ['USD'],
    }),
    exchange: Type.String({
      description: 'Exchange where instrument is traded',
      examples: ['NASDAQ'],
    }),
    mic_code: Type.String({
      description: 'Market identifier code (MIC) under ISO 10383 standard',
      examples: ['XNGS'],
    }),
    country: Type.String({
      description: 'Country where exchange is located',
      examples: ['United States'],
    }),
    type: Type.String({ description: 'Common issue type', examples: ['Common Stock'] }),
    figi_code: Type.String({
      description: 'Financial instrument global identifier (FIGI)',
      examples: ['BBG000B9Y5X2'],
    }),
    cfi_code: Type.String({
      description: 'Classification of Financial Instruments (CFI)',
      examples: ['ESVUFR'],
    }),
    isin: Type.String({
      description:
        'International securities identification number (ISIN). Available with the <a href="https://twelvedata.com/account/add-ons">ISIN Data add-on</a>.',
      examples: ['US0378331005'],
    }),
    cusip: Type.String({
      description:
        'A unique nine-character alphanumeric code used to identify financial securities, ensuring accurate data retrieval for the specified asset. Available with the <a href="https://twelvedata.com/account/add-ons">CUSIP Data add-on</a>.',
      examples: ['037833100'],
    }),
    access: Type.Optional(EtfResponseItemAccessSchema),
  },
  {
    ref: 'StocksResponseItem',
    description: 'StocksResponseItem represents details of a stock instrument',
  },
)

export type StocksResponseItem = Static<typeof StocksResponseItemSchema>

export const SymbolSearchResponseItemAccessSchema = Type.Object(
  {
    global: Type.String({ description: 'Level of access to the symbol', examples: ['Basic'] }),
    plan: Type.String({
      description: 'The individual plan name for the symbol',
      examples: ['Basic'],
    }),
    plan_business: Type.String({
      description: 'The business plan name for the symbol',
      examples: ['Basic'],
    }),
  },
  {
    ref: 'SymbolSearchResponseItemAccess',
    description: 'Info on which plan symbol is available (displayed then `show_plan` is `true`)',
  },
)

export type SymbolSearchResponseItemAccess = Static<typeof SymbolSearchResponseItemAccessSchema>

export const SymbolSearchResponseItemSchema = Type.Object(
  {
    symbol: Type.String({ description: 'Ticker symbol of instrument', examples: ['AA'] }),
    instrument_name: Type.String({ description: 'Name of exchange', examples: ['Alcoa Corp'] }),
    exchange: Type.String({
      description: 'Exchange where instrument is traded',
      examples: ['NYSE'],
    }),
    mic_code: Type.String({
      description: 'Market identifier code (MIC) under ISO 10383 standard',
      examples: ['XNYS'],
    }),
    exchange_timezone: Type.String({
      description: 'Time zone where exchange is located',
      examples: ['America/New_York'],
    }),
    instrument_type: Type.String({ description: 'Type of instrument', examples: ['Common Stock'] }),
    country: Type.String({
      description: 'Country to which stock exchange belongs to',
      examples: ['United States'],
    }),
    currency: Type.String({
      description: 'Currency in which the instrument is traded',
      examples: ['USD'],
    }),
    access: Type.Optional(SymbolSearchResponseItemAccessSchema),
  },
  {
    ref: 'SymbolSearchResponseItem',
    description: 'SymbolSearchResponseItem represents details of a symbol search result',
  },
)

export type SymbolSearchResponseItem = Static<typeof SymbolSearchResponseItemSchema>

export const TechnicalIndicatorsResponseMacdOutputValueSchema = Type.Object(
  {
    default_color: Type.Optional(
      Type.String({
        description: 'Suggested color for displaying returns hex color code',
        examples: ['#FF0000'],
      }),
    ),
    display: Type.Optional(
      Type.Union(
        [
          Type.Literal('line'),
          Type.Literal('histogram'),
          Type.Literal('candle'),
          Type.Literal('points'),
        ],
        { description: 'How output value should be rendered', examples: ['line'] },
      ),
    ),
    min_range: Type.Optional(
      Type.Integer({ description: 'If output value has minimum bound', examples: [0] }),
    ),
    max_range: Type.Optional(
      Type.Integer({ description: 'If output value has maximum bound', examples: [5] }),
    ),
  },
  {
    ref: 'TechnicalIndicatorsResponseMacdOutputValue',
    description:
      'Output parameter name. Example values: <code>ad</code>, <code>add</code>, <code>adxr</code>, <code>aroonosc</code>,  <code>macd</code>, <code>macd_signal</code>, <code>macd_hist</code>, etc',
  },
)

export type TechnicalIndicatorsResponseMacdOutputValue = Static<
  typeof TechnicalIndicatorsResponseMacdOutputValueSchema
>

export const TechnicalIndicatorsResponseMacdOutputValuesSchema = Type.Object(
  { parameter_name: Type.Optional(TechnicalIndicatorsResponseMacdOutputValueSchema) },
  { ref: 'TechnicalIndicatorsResponseMacdOutputValues', description: 'An array of output values' },
)

export type TechnicalIndicatorsResponseMacdOutputValues = Static<
  typeof TechnicalIndicatorsResponseMacdOutputValuesSchema
>

export const TechnicalIndicatorsResponseMacdParameterSchema = Type.Object(
  {
    default: Type.Optional(
      Type.Integer({ description: 'Specifies parameter value set by default', examples: [12] }),
    ),
    max_range: Type.Optional(
      Type.Integer({
        description: 'If the parameter has upper bound in order to ensure correct calculation',
        examples: [1],
      }),
    ),
    min_range: Type.Optional(
      Type.Integer({
        description: 'If the parameter has lower bound in order to ensure correct calculation',
        examples: [1],
      }),
    ),
    range: Type.Optional(
      Type.Array(Type.String(), {
        description: 'An array of available parameter values',
        examples: [['open', 'high', 'low', 'close']],
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'Type of parameter might be <code>string</code>, <code>int</code>, <code>float</code> or <code>array</code>',
        examples: ['int'],
      }),
    ),
  },
  {
    ref: 'TechnicalIndicatorsResponseMacdParameter',
    description:
      'Input parameter name. Example values: <code>series_type</code>, <code>fast_period</code>, <code>slow_period</code>, <code>time_period</code>, <code>signal_period</code>',
  },
)

export type TechnicalIndicatorsResponseMacdParameter = Static<
  typeof TechnicalIndicatorsResponseMacdParameterSchema
>

export const TechnicalIndicatorsResponseMacdParametersSchema = Type.Object(
  { parameter_name: Type.Optional(TechnicalIndicatorsResponseMacdParameterSchema) },
  {
    ref: 'TechnicalIndicatorsResponseMacdParameters',
    description: 'An array of input parameters for the indicator',
  },
)

export type TechnicalIndicatorsResponseMacdParameters = Static<
  typeof TechnicalIndicatorsResponseMacdParametersSchema
>

export const TechnicalIndicatorsResponseMacdTintingSchema = Type.Object(
  {
    display: Type.Optional(
      Type.String({ description: 'How the tinting should be rendered', examples: ['fill'] }),
    ),
    color: Type.Optional(
      Type.String({ description: 'Hex color code for the tinting', examples: ['#FF0000'] }),
    ),
    transparency: Type.Optional(
      Type.Number({
        description: 'Transparency level, float value from <code>0</code> to <code>1</code>',
        examples: [0.5],
      }),
    ),
    lower_bound: Type.Optional(
      Type.Object(
        {},
        {
          description: 'Lower bound of tinting, can be a number or a return parameter name',
          examples: ['0'],
        },
      ),
    ),
    upper_bound: Type.Optional(
      Type.Object(
        {},
        {
          description: 'Upper bound of tinting, can be a number or a return parameter name',
          examples: ['macd'],
        },
      ),
    ),
  },
  {
    ref: 'TechnicalIndicatorsResponseMacdTinting',
    description: 'An array of tinting values used for proper indicator coloring',
  },
)

export type TechnicalIndicatorsResponseMacdTinting = Static<
  typeof TechnicalIndicatorsResponseMacdTintingSchema
>

export const TimeSeriesCrossItemSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime at local exchange time referring to when the bar with specified interval was opened',
      examples: ['2025-02-28 14:30:00'],
    }),
    open: Type.String({
      description: 'Price at the opening of the current bar',
      examples: ['0.0000081115665'],
    }),
    high: Type.String({
      description: 'Highest price which occurred during the current bar',
      examples: ['0.0000081273069'],
    }),
    low: Type.String({
      description: 'Lowest price which occurred during the current bar',
      examples: ['0.0000081088287'],
    }),
    close: Type.String({
      description: 'Close price at the end of the bar',
      examples: ['0.0000081268066'],
    }),
  },
  {
    ref: 'TimeSeriesCrossItem',
    description: 'TimeSeriesCrossItem represents a single data point in the time series',
  },
)

export type TimeSeriesCrossItem = Static<typeof TimeSeriesCrossItemSchema>

export const TimeSeriesItemSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime at local exchange time referring to when the bar with specified interval was opened.',
      examples: ['2021-09-16 15:59:00'],
    }),
    open: Type.String({
      description: 'Price at the opening of current bar',
      examples: ['148.73500'],
    }),
    high: Type.String({
      description: 'Highest price which occurred during the current bar.',
      examples: ['148.86000'],
    }),
    low: Type.String({
      description: 'Lowest price which occurred during the current bar.',
      examples: ['148.73000'],
    }),
    close: Type.String({
      description: 'Close price at the end of the bar.',
      examples: ['148.85001'],
    }),
    volume: Type.Optional(
      Type.String({
        description: 'Trading volume which occurred during the current bar',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'TimeSeriesItem' },
)

export type TimeSeriesItem = Static<typeof TimeSeriesItemSchema>

export const GetTimeSeriesAd200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['AD - Chaikin A/D Line'],
    }),
  },
  {
    ref: 'GetTimeSeriesAd_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesAd200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesAd200ResponseMetaIndicatorSchema
>

export const TimeSeriesIndicatorMetaSchema = Type.Object(
  {
    symbol: Type.Optional(
      Type.String({
        description: 'The ticker symbol of an instrument for which data was requested.',
        examples: ['AAPL'],
      }),
    ),
    interval: Type.Optional(
      Type.String({
        description: 'The time gap between consecutive data points.',
        examples: ['1min'],
      }),
    ),
    currency: Type.Optional(
      Type.String({ description: 'The currency of a traded instrument.', examples: ['USD'] }),
    ),
    exchange_timezone: Type.Optional(
      Type.String({
        description: 'The timezone of the exchange where the instrument is traded.',
        examples: ['America/New_York'],
      }),
    ),
    exchange: Type.Optional(
      Type.String({
        description: 'The exchange name where the instrument is traded.',
        examples: ['NASDAQ'],
      }),
    ),
    mic_code: Type.Optional(
      Type.String({
        description:
          'The Market Identifier Code (MIC) of the exchange where the instrument is traded.',
        examples: ['XNAS'],
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The asset class to which the instrument belongs.',
        examples: ['Common Stock'],
      }),
    ),
  },
  {
    ref: 'TimeSeriesIndicatorMeta',
    description: 'Common metadata fields for time series indicator responses',
  },
)

export type TimeSeriesIndicatorMeta = Static<typeof TimeSeriesIndicatorMetaSchema>

export const GetTimeSeriesAd200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesAd200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesAd_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesAd200ResponseMeta = Static<typeof GetTimeSeriesAd200ResponseMetaSchema>

export const GetTimeSeriesAd200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    ad: Type.String({ description: 'AD value', examples: ['2262629.83773'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesAd_200_response_values_inner' },
)

export type GetTimeSeriesAd200ResponseValuesInner = Static<
  typeof GetTimeSeriesAd200ResponseValuesInnerSchema
>

export const GetTimeSeriesAd200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesAd200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesAd200ResponseValuesInnerSchema),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesAd_200_response' },
)

export type GetTimeSeriesAd200Response = Static<typeof GetTimeSeriesAd200ResponseSchema>

export const GetTimeSeriesAdd200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['ADD - Arithmetic Addition'],
    }),
    series_type_1: Type.String({
      description: 'Price type used as the first part of technical indicator',
      examples: ['open'],
    }),
    series_type_2: Type.String({
      description: 'Price type used as the second part of technical indicator',
      examples: ['close'],
    }),
  },
  {
    ref: 'GetTimeSeriesAdd_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesAdd200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesAdd200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesAdd200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesAdd200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesAdd_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesAdd200ResponseMeta = Static<typeof GetTimeSeriesAdd200ResponseMetaSchema>

export const GetTimeSeriesAdd200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    add: Type.String({ description: 'Add value', examples: ['402.10798'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesAdd_200_response_values_inner' },
)

export type GetTimeSeriesAdd200ResponseValuesInner = Static<
  typeof GetTimeSeriesAdd200ResponseValuesInnerSchema
>

export const GetTimeSeriesAdd200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesAdd200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesAdd200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesAdd_200_response' },
)

export type GetTimeSeriesAdd200Response = Static<typeof GetTimeSeriesAdd200ResponseSchema>

export const GetTimeSeriesAdOsc200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['ADOSC - Chaikin A/D Oscillator'],
    }),
    fast_period: Type.Integer({
      description: 'Number of periods for fast moving average',
      examples: [12],
    }),
    slow_period: Type.Integer({
      description: 'Number of periods for slow moving average',
      examples: [26],
    }),
  },
  {
    ref: 'GetTimeSeriesAdOsc_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesAdOsc200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesAdOsc200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesAdOsc200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesAdOsc200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesAdOsc_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesAdOsc200ResponseMeta = Static<
  typeof GetTimeSeriesAdOsc200ResponseMetaSchema
>

export const GetTimeSeriesAdOsc200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    adosc: Type.String({ description: 'Adosc value', examples: ['-233315.15185'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesAdOsc_200_response_values_inner' },
)

export type GetTimeSeriesAdOsc200ResponseValuesInner = Static<
  typeof GetTimeSeriesAdOsc200ResponseValuesInnerSchema
>

export const GetTimeSeriesAdOsc200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesAdOsc200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesAdOsc200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesAdOsc_200_response' },
)

export type GetTimeSeriesAdOsc200Response = Static<typeof GetTimeSeriesAdOsc200ResponseSchema>

export const GetTimeSeriesAdx200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['ADX - Average Directional Index'],
    }),
    time_period: Type.Integer({ description: 'Number of periods to average over', examples: [14] }),
  },
  {
    ref: 'GetTimeSeriesAdx_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesAdx200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesAdx200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesAdx200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesAdx200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesAdx_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesAdx200ResponseMeta = Static<typeof GetTimeSeriesAdx200ResponseMetaSchema>

export const GetTimeSeriesAdx200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    adx: Type.String({ description: 'ADX value', examples: ['49.22897'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesAdx_200_response_values_inner' },
)

export type GetTimeSeriesAdx200ResponseValuesInner = Static<
  typeof GetTimeSeriesAdx200ResponseValuesInnerSchema
>

export const GetTimeSeriesAdx200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesAdx200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesAdx200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesAdx_200_response' },
)

export type GetTimeSeriesAdx200Response = Static<typeof GetTimeSeriesAdx200ResponseSchema>

export const GetTimeSeriesAdxr200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['ADXR - Average Directional Movement Index Rating'],
    }),
    time_period: Type.Integer({ description: 'Number of periods to average over', examples: [14] }),
  },
  {
    ref: 'GetTimeSeriesAdxr_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesAdxr200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesAdxr200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesAdxr200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesAdxr200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesAdxr_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesAdxr200ResponseMeta = Static<typeof GetTimeSeriesAdxr200ResponseMetaSchema>

export const GetTimeSeriesAdxr200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    adxr: Type.String({ description: 'Adxr value', examples: ['37.43665'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesAdxr_200_response_values_inner' },
)

export type GetTimeSeriesAdxr200ResponseValuesInner = Static<
  typeof GetTimeSeriesAdxr200ResponseValuesInnerSchema
>

export const GetTimeSeriesAdxr200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesAdxr200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesAdxr200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesAdxr_200_response' },
)

export type GetTimeSeriesAdxr200Response = Static<typeof GetTimeSeriesAdxr200ResponseSchema>

export const GetAnalystRatingsLight200ResponseMetaSchema = Type.Object(
  {
    symbol: Type.String({ description: 'Symbol ticker of the instrument', examples: ['AAPL'] }),
    name: Type.String({ description: 'Name of the instrument', examples: ['Apple Inc'] }),
    currency: Type.String({
      description: 'Currency in which the instrument is traded',
      examples: ['USD'],
    }),
    exchange_timezone: Type.String({
      description: 'Timezone of the exchange',
      examples: ['America/New_York'],
    }),
    exchange: Type.String({
      description: 'Exchange where the instrument is traded',
      examples: ['NASDAQ'],
    }),
    mic_code: Type.String({
      description: 'Market identifier code (MIC) under ISO 10383 standard',
      examples: ['XNGS'],
    }),
    type: Type.String({ description: 'Type of the instrument', examples: ['Common Stock'] }),
  },
  {
    ref: 'GetAnalystRatingsLight_200_response_meta',
    description: 'Meta information about the instrument',
  },
)

export type GetAnalystRatingsLight200ResponseMeta = Static<
  typeof GetAnalystRatingsLight200ResponseMetaSchema
>

export const GetAnalystRatingsLight200ResponseRatingsInnerSchema = Type.Object(
  {
    date: Type.String({
      description: 'Date when the rating was released',
      examples: ['2022-08-19'],
    }),
    firm: Type.String({ description: 'Firm that issued the ranking', examples: ['Keybanc'] }),
    rating_change: Type.Optional(
      Type.String({
        description:
          'Defines the action of the firm to ranking, could be `Maintains`, `Upgrade`, `Downgrade`, `Initiates` or `Reiterates`',
        examples: ['Maintains'],
      }),
    ),
    rating_current: Type.Optional(
      Type.String({
        description: "Current firm's ranking of the instrument",
        examples: ['Overweight'],
      }),
    ),
    rating_prior: Type.Optional(
      Type.String({
        description: "Prior firm's ranking of the instrument",
        examples: ['Overweight'],
      }),
    ),
  },
  { ref: 'GetAnalystRatingsLight_200_response_ratings_inner' },
)

export type GetAnalystRatingsLight200ResponseRatingsInner = Static<
  typeof GetAnalystRatingsLight200ResponseRatingsInnerSchema
>

export const GetAnalystRatingsLight200ResponseSchema = Type.Object(
  {
    meta: GetAnalystRatingsLight200ResponseMetaSchema,
    ratings: Type.Optional(
      Type.Array(GetAnalystRatingsLight200ResponseRatingsInnerSchema, {
        description: 'List of analyst ratings',
      }),
    ),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetAnalystRatingsLight_200_response' },
)

export type GetAnalystRatingsLight200Response = Static<
  typeof GetAnalystRatingsLight200ResponseSchema
>

export const GetAnalystRatingsUsEquities200ResponseRatingsInnerSchema = Type.Object(
  {
    date: Type.String({
      description: 'Date when the rating was released',
      examples: ['2022-08-19'],
    }),
    firm: Type.String({ description: 'Firm that issued the ranking', examples: ['Keybanc'] }),
    analyst_name: Type.Optional(
      Type.String({ description: 'Name of an analyst', examples: ['Brandon Nispel'] }),
    ),
    rating_change: Type.Optional(
      Type.String({
        description:
          'Defines the action of the firm to ranking, could be `Maintains`, `Upgrade`, `Downgrade`, `Initiates`, `Reiterates`, `Assumes`, or `Reinstates`',
        examples: ['Maintains'],
      }),
    ),
    rating_current: Type.Optional(
      Type.String({
        description: "Current firm's ranking of the instrument",
        examples: ['Overweight'],
      }),
    ),
    rating_prior: Type.Optional(
      Type.String({
        description: "Prior firm's ranking of the instrument",
        examples: ['Overweight'],
      }),
    ),
    time: Type.Optional(
      Type.String({
        description: 'Time when the rating was released or updated',
        examples: ['08:29:48'],
      }),
    ),
    action_price_target: Type.Optional(
      Type.String({
        description: 'Action that firm took towards target price',
        examples: ['Raises'],
      }),
    ),
    price_target_current: Type.Optional(
      Type.Number({
        description: "Current firm's price target for the instrument",
        examples: [185.14],
      }),
    ),
    price_target_prior: Type.Optional(
      Type.Number({
        description: "Prior firm's price target for the instrument",
        examples: [177.01],
      }),
    ),
  },
  { ref: 'GetAnalystRatingsUsEquities_200_response_ratings_inner' },
)

export type GetAnalystRatingsUsEquities200ResponseRatingsInner = Static<
  typeof GetAnalystRatingsUsEquities200ResponseRatingsInnerSchema
>

export const GetAnalystRatingsUsEquities200ResponseSchema = Type.Object(
  {
    meta: GetAnalystRatingsLight200ResponseMetaSchema,
    ratings: Type.Optional(
      Type.Array(GetAnalystRatingsUsEquities200ResponseRatingsInnerSchema, {
        description: 'List of analyst ratings',
      }),
    ),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetAnalystRatingsUsEquities_200_response' },
)

export type GetAnalystRatingsUsEquities200Response = Static<
  typeof GetAnalystRatingsUsEquities200ResponseSchema
>

export const GetApiUsage200ResponseSchema = Type.Object(
  {
    timestamp: Type.String({
      description: 'Current timestamp in UTC timezone',
      examples: ['2025-05-07 11:10:12'],
    }),
    current_usage: Type.Integer({
      description: 'Number of requests made in last minute',
      examples: [3],
    }),
    plan_limit: Type.Integer({
      description: 'Your personal API limit (requests/minute) depending on the plan',
      examples: [8],
    }),
    daily_usage: Type.Optional(
      Type.Integer({
        description:
          'API credits used today, counted from midnight UTC. Returned only on the Basic plan; paid plans have no daily limit.',
        examples: [120],
      }),
    ),
    plan_daily_limit: Type.Optional(
      Type.Integer({
        description:
          'Daily cap of API credits. Returned only on the Basic plan, where it is 800; paid plans have no daily limit.',
        examples: [800],
      }),
    ),
    plan_category: Type.Optional(
      Type.String({ description: 'Plan category name', examples: ['basic'] }),
    ),
  },
  { ref: 'GetApiUsage_200_response' },
)

export type GetApiUsage200Response = Static<typeof GetApiUsage200ResponseSchema>

export const GetTimeSeriesApo200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['APO - Absolute Price Oscillator'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
    fast_period: Type.Integer({
      description: 'Number of periods for fast moving average',
      examples: [12],
    }),
    slow_period: Type.Integer({
      description: 'Number of periods for slow moving average',
      examples: [26],
    }),
    ma_type: Type.String({ description: 'Type of moving average used', examples: ['SMA'] }),
  },
  {
    ref: 'GetTimeSeriesApo_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesApo200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesApo200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesApo200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesApo200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesApo_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesApo200ResponseMeta = Static<typeof GetTimeSeriesApo200ResponseMetaSchema>

export const GetTimeSeriesApo200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    apo: Type.String({ description: 'APO value', examples: ['-0.54508'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesApo_200_response_values_inner' },
)

export type GetTimeSeriesApo200ResponseValuesInner = Static<
  typeof GetTimeSeriesApo200ResponseValuesInnerSchema
>

export const GetTimeSeriesApo200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesApo200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesApo200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesApo_200_response' },
)

export type GetTimeSeriesApo200Response = Static<typeof GetTimeSeriesApo200ResponseSchema>

export const GetTimeSeriesAroon200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['AROON - Aroon Indicator'],
    }),
    time_period: Type.Integer({ description: 'Number of periods to average over', examples: [14] }),
  },
  {
    ref: 'GetTimeSeriesAroon_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesAroon200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesAroon200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesAroon200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesAroon200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesAroon_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesAroon200ResponseMeta = Static<
  typeof GetTimeSeriesAroon200ResponseMetaSchema
>

export const GetTimeSeriesAroon200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    aroon_down: Type.String({ description: 'Aroon down value', examples: ['92.85714'] }),
    aroon_up: Type.String({ description: 'Aroon up value', examples: ['0.0'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesAroon_200_response_values_inner' },
)

export type GetTimeSeriesAroon200ResponseValuesInner = Static<
  typeof GetTimeSeriesAroon200ResponseValuesInnerSchema
>

export const GetTimeSeriesAroon200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesAroon200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesAroon200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesAroon_200_response' },
)

export type GetTimeSeriesAroon200Response = Static<typeof GetTimeSeriesAroon200ResponseSchema>

export const GetTimeSeriesAroonOsc200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['AROONOSC - Aroon Oscillator'],
    }),
    time_period: Type.Integer({ description: 'Number of periods to average over', examples: [14] }),
  },
  {
    ref: 'GetTimeSeriesAroonOsc_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesAroonOsc200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesAroonOsc200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesAroonOsc200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesAroonOsc200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesAroonOsc_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesAroonOsc200ResponseMeta = Static<
  typeof GetTimeSeriesAroonOsc200ResponseMetaSchema
>

export const GetTimeSeriesAroonOsc200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    aroonosc: Type.String({ description: 'Aroon oscillator value', examples: ['-92.85714'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesAroonOsc_200_response_values_inner' },
)

export type GetTimeSeriesAroonOsc200ResponseValuesInner = Static<
  typeof GetTimeSeriesAroonOsc200ResponseValuesInnerSchema
>

export const GetTimeSeriesAroonOsc200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesAroonOsc200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesAroonOsc200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesAroonOsc_200_response' },
)

export type GetTimeSeriesAroonOsc200Response = Static<typeof GetTimeSeriesAroonOsc200ResponseSchema>

export const GetTimeSeriesAtr200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['ATR - Average True Range'],
    }),
    time_period: Type.Integer({ description: 'Number of periods to average over', examples: [14] }),
  },
  {
    ref: 'GetTimeSeriesAtr_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesAtr200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesAtr200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesAtr200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesAtr200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesAtr_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesAtr200ResponseMeta = Static<typeof GetTimeSeriesAtr200ResponseMetaSchema>

export const GetTimeSeriesAtr200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    atr: Type.String({ description: 'ATR value', examples: ['0.19828'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesAtr_200_response_values_inner' },
)

export type GetTimeSeriesAtr200ResponseValuesInner = Static<
  typeof GetTimeSeriesAtr200ResponseValuesInnerSchema
>

export const GetTimeSeriesAtr200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesAtr200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesAtr200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesAtr_200_response' },
)

export type GetTimeSeriesAtr200Response = Static<typeof GetTimeSeriesAtr200ResponseSchema>

export const GetTimeSeriesAvg200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['AVG - Average'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
    time_period: Type.Integer({ description: 'Number of periods to average over', examples: [9] }),
  },
  {
    ref: 'GetTimeSeriesAvg_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesAvg200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesAvg200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesAvg200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesAvg200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesAvg_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesAvg200ResponseMeta = Static<typeof GetTimeSeriesAvg200ResponseMetaSchema>

export const GetTimeSeriesAvg200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    avg: Type.String({ description: 'Avg value', examples: ['201.53871'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesAvg_200_response_values_inner' },
)

export type GetTimeSeriesAvg200ResponseValuesInner = Static<
  typeof GetTimeSeriesAvg200ResponseValuesInnerSchema
>

export const GetTimeSeriesAvg200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesAvg200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesAvg200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesAvg_200_response' },
)

export type GetTimeSeriesAvg200Response = Static<typeof GetTimeSeriesAvg200ResponseSchema>

export const GetTimeSeriesAvgPrice200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['AVGPRICE - Average Price'],
    }),
  },
  {
    ref: 'GetTimeSeriesAvgPrice_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesAvgPrice200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesAvgPrice200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesAvgPrice200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesAvgPrice200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesAvgPrice_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesAvgPrice200ResponseMeta = Static<
  typeof GetTimeSeriesAvgPrice200ResponseMetaSchema
>

export const GetTimeSeriesAvgPrice200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    avgprice: Type.String({ description: 'Avgprice value', examples: ['201.02449'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesAvgPrice_200_response_values_inner' },
)

export type GetTimeSeriesAvgPrice200ResponseValuesInner = Static<
  typeof GetTimeSeriesAvgPrice200ResponseValuesInnerSchema
>

export const GetTimeSeriesAvgPrice200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesAvgPrice200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesAvgPrice200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesAvgPrice_200_response' },
)

export type GetTimeSeriesAvgPrice200Response = Static<typeof GetTimeSeriesAvgPrice200ResponseSchema>

export const GetBalanceSheet200ResponseMetaSchema = Type.Object(
  {
    symbol: Type.String({ description: 'Ticker symbol of instrument', examples: ['AAPL'] }),
    name: Type.String({ description: 'Name of the company', examples: ['Apple Inc'] }),
    currency: Type.String({
      description: 'Currency of the balance sheet according to the ISO 4217 standard',
      examples: ['USD'],
    }),
    exchange: Type.String({
      description: 'Exchange where instrument is traded',
      examples: ['NASDAQ'],
    }),
    mic_code: Type.String({
      description: 'Market identifier code (MIC) under ISO 10383 standard',
      examples: ['XNAS'],
    }),
    exchange_timezone: Type.String({
      description: 'Exchange timezone',
      examples: ['America/New_York'],
    }),
    period: Type.String({
      description: 'Values can be annual or quarterly',
      examples: ['Quarterly'],
    }),
  },
  { ref: 'GetBalanceSheet_200_response_meta', description: 'Metadata about the balance sheet' },
)

export type GetBalanceSheet200ResponseMeta = Static<typeof GetBalanceSheet200ResponseMetaSchema>

export const GetBalanceSheet200ResponseBalanceSheetInnerAssetsCurrentAssetsSchema = Type.Object(
  {
    cash: Type.Optional(
      Type.Number({
        description: 'Cash includes currency, bank accounts, and undeposited checks',
        examples: [17305000000],
      }),
    ),
    cash_equivalents: Type.Optional(
      Type.Number({
        description:
          'Represents cash equivalents that have high credit quality and are highly liquid',
        examples: [17635000000],
      }),
    ),
    cash_and_cash_equivalents: Type.Optional(
      Type.Number({
        description:
          "Combined value of cash and cash equivalents when company doesn't report a breakdown",
        examples: [34940000000],
      }),
    ),
    other_short_term_investments: Type.Optional(
      Type.Number({
        description: 'Represents other short term investments',
        examples: [27699000000],
      }),
    ),
    accounts_receivable: Type.Optional(
      Type.Number({
        description:
          'Represents the balance of money due to a firm for goods or services delivered or used but not yet paid for by customers',
        examples: [26278000000],
      }),
    ),
    other_receivables: Type.Optional(
      Type.Number({ description: 'Represents other receivables', examples: [25228000000] }),
    ),
    inventory: Type.Optional(
      Type.Number({
        description:
          'Represents the goods available for sale and raw materials used to produce goods available for sale',
        examples: [6580000000],
      }),
    ),
    prepaid_assets: Type.Optional(
      Type.Number({
        description:
          'Represents expense that has already been paid for, but which has not yet been consumed',
        examples: [0],
      }),
    ),
    restricted_cash: Type.Optional(
      Type.Number({
        description:
          'Represents money that is held for a specific purpose and thus not available to the company for immediate or general business use',
        examples: [0],
      }),
    ),
    assets_held_for_sale: Type.Optional(
      Type.Number({ description: 'Represents assets which company plans to sell', examples: [0] }),
    ),
    hedging_assets: Type.Optional(
      Type.Number({
        description: 'Represents money that is spent on hedging assets',
        examples: [0],
      }),
    ),
    other_current_assets: Type.Optional(
      Type.Number({ description: 'Represents other current assets', examples: [14111000000] }),
    ),
    total_current_assets: Type.Optional(
      Type.Number({
        description: 'All current assets values in a total',
        examples: [134836000000],
      }),
    ),
  },
  {
    ref: 'GetBalanceSheet_200_response_balance_sheet_inner_assets_current_assets',
    description: 'Current assets section',
  },
)

export type GetBalanceSheet200ResponseBalanceSheetInnerAssetsCurrentAssets = Static<
  typeof GetBalanceSheet200ResponseBalanceSheetInnerAssetsCurrentAssetsSchema
>

export const GetBalanceSheet200ResponseBalanceSheetInnerAssetsNonCurrentAssetsSchema = Type.Object(
  {
    properties: Type.Optional(
      Type.Number({ description: 'Represents property owned', examples: [0] }),
    ),
    land_and_improvements: Type.Optional(
      Type.Number({
        description: 'Represents land and improvements owned',
        examples: [20041000000],
      }),
    ),
    machinery_furniture_equipment: Type.Optional(
      Type.Number({
        description: 'Represents office equipment, furniture, and vehicles owned',
        examples: [78659000000],
      }),
    ),
    construction_in_progress: Type.Optional(
      Type.Number({
        description: 'Represents the cost of construction work, which is not yet completed',
        examples: [0],
      }),
    ),
    leases: Type.Optional(
      Type.Number({
        description: 'Represents operating and financial leases',
        examples: [11023000000],
      }),
    ),
    accumulated_depreciation: Type.Optional(
      Type.Number({
        description: 'Represents the cumulative depreciation of an asset that has been recorded',
        examples: [-70283000000],
      }),
    ),
    goodwill: Type.Optional(
      Type.Number({
        description:
          'Represents the value of a brand name, solid customer base, good customer relations, good employee relations, and proprietary technology',
        examples: [0],
      }),
    ),
    investment_properties: Type.Optional(
      Type.Number({
        description:
          'Represents real estate property purchased with the intention of earning a return on the investment',
        examples: [0],
      }),
    ),
    financial_assets: Type.Optional(
      Type.Number({
        description:
          'Represents liquid asset that gets its value from a contractual right or ownership claim',
        examples: [0],
      }),
    ),
    intangible_assets: Type.Optional(
      Type.Number({
        description: 'Represents the patents, trademarks, and other intellectual properties',
        examples: [0],
      }),
    ),
    investments_and_advances: Type.Optional(
      Type.Number({
        description: 'Represents available for sale financial securities',
        examples: [127877000000],
      }),
    ),
    other_non_current_assets: Type.Optional(
      Type.Number({ description: 'Represents other long-term assets', examples: [48849000000] }),
    ),
    total_non_current_assets: Type.Optional(
      Type.Number({
        description: 'All long-term assets values in total',
        examples: [216166000000],
      }),
    ),
  },
  {
    ref: 'GetBalanceSheet_200_response_balance_sheet_inner_assets_non_current_assets',
    description: 'Non-current assets section',
  },
)

export type GetBalanceSheet200ResponseBalanceSheetInnerAssetsNonCurrentAssets = Static<
  typeof GetBalanceSheet200ResponseBalanceSheetInnerAssetsNonCurrentAssetsSchema
>

export const GetBalanceSheet200ResponseBalanceSheetInnerAssetsSchema = Type.Object(
  {
    current_assets: Type.Optional(
      GetBalanceSheet200ResponseBalanceSheetInnerAssetsCurrentAssetsSchema,
    ),
    non_current_assets: Type.Optional(
      GetBalanceSheet200ResponseBalanceSheetInnerAssetsNonCurrentAssetsSchema,
    ),
    total_assets: Type.Optional(
      Type.Number({
        description: 'The sum of total_current_assets + total_non_current_assets',
        examples: [351002000000],
      }),
    ),
  },
  {
    ref: 'GetBalanceSheet_200_response_balance_sheet_inner_assets',
    description: 'Assets section of the balance sheet',
  },
)

export type GetBalanceSheet200ResponseBalanceSheetInnerAssets = Static<
  typeof GetBalanceSheet200ResponseBalanceSheetInnerAssetsSchema
>

export const GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesCurrentLiabilitiesSchema =
  Type.Object(
    {
      accounts_payable: Type.Optional(
        Type.Number({
          description:
            'Refers to an account within the general ledger that represents an obligation to pay off a short-term debt to creditors or suppliers',
          examples: [54763000000],
        }),
      ),
      accrued_expenses: Type.Optional(
        Type.Number({
          description:
            'Represents payments that a company is obligated to pay in the future for which goods and services have already been delivered',
          examples: [0],
        }),
      ),
      short_term_debt: Type.Optional(
        Type.Number({
          description: 'Represents current debt and capital lease obligations',
          examples: [15613000000],
        }),
      ),
      deferred_revenue: Type.Optional(
        Type.Number({
          description:
            'Represents advance payments a company receives for products or services that are to be delivered or performed in the future',
          examples: [7612000000],
        }),
      ),
      tax_payable: Type.Optional(
        Type.Number({
          description: 'Represents taxes due to the government within one year',
          examples: [0],
        }),
      ),
      pensions: Type.Optional(
        Type.Number({ description: 'Represents to pensions to be paid out', examples: [0] }),
      ),
      other_current_liabilities: Type.Optional(
        Type.Number({
          description: 'Represents other current liabilities',
          examples: [47493000000],
        }),
      ),
      total_current_liabilities: Type.Optional(
        Type.Number({
          description: 'Represents total current liabilities',
          examples: [125481000000],
        }),
      ),
    },
    {
      ref: 'GetBalanceSheet_200_response_balance_sheet_inner_liabilities_current_liabilities',
      description: 'Current liabilities section',
    },
  )

export type GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesCurrentLiabilities = Static<
  typeof GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesCurrentLiabilitiesSchema
>

export const GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesNonCurrentLiabilitiesSchema =
  Type.Object(
    {
      long_term_provisions: Type.Optional(
        Type.Number({
          description: 'Represents money set aside for employee benefits such as gratuity',
          examples: [0],
        }),
      ),
      long_term_debt: Type.Optional(
        Type.Number({
          description:
            'Represents amount of outstanding debt that has a maturity of 12 months or longer',
          examples: [109106000000],
        }),
      ),
      provision_for_risks_and_charges: Type.Optional(
        Type.Number({
          description: 'Represents funds set aside as assets to pay for anticipated future losses',
          examples: [24689000000],
        }),
      ),
      deferred_liabilities: Type.Optional(
        Type.Number({
          description:
            'Represents revenue producing activity for which revenue has not yet been recognized, and is not expected to be recognized in the next 12 months',
          examples: [0],
        }),
      ),
      derivative_product_liabilities: Type.Optional(
        Type.Number({
          description:
            'Represents the value of derivative financial instruments that a company has issued',
          examples: [0],
        }),
      ),
      other_non_current_liabilities: Type.Optional(
        Type.Number({
          description: 'Represents other non-current liabilities',
          examples: [28636000000],
        }),
      ),
      total_non_current_liabilities: Type.Optional(
        Type.Number({
          description: 'Represents total non-current liabilities',
          examples: [162431000000],
        }),
      ),
    },
    {
      ref: 'GetBalanceSheet_200_response_balance_sheet_inner_liabilities_non_current_liabilities',
      description: 'Non-current liabilities section',
    },
  )

export type GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesNonCurrentLiabilities = Static<
  typeof GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesNonCurrentLiabilitiesSchema
>

export const GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesSchema = Type.Object(
  {
    current_liabilities: Type.Optional(
      GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesCurrentLiabilitiesSchema,
    ),
    non_current_liabilities: Type.Optional(
      GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesNonCurrentLiabilitiesSchema,
    ),
    total_liabilities: Type.Optional(
      Type.Number({
        description: 'The sum of total_current_liabilities + total_non_current_liabilities',
        examples: [287912000000],
      }),
    ),
  },
  {
    ref: 'GetBalanceSheet_200_response_balance_sheet_inner_liabilities',
    description: 'Liabilities section of the balance sheet',
  },
)

export type GetBalanceSheet200ResponseBalanceSheetInnerLiabilities = Static<
  typeof GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesSchema
>

export const GetBalanceSheet200ResponseBalanceSheetInnerShareholdersEquitySchema = Type.Object(
  {
    common_stock: Type.Optional(
      Type.Number({
        description:
          'Represents net worth of investors shares, which is equal to the total_assets - total_liabilities',
        examples: [57365000000],
      }),
    ),
    retained_earnings: Type.Optional(
      Type.Number({
        description: 'Refers to the profits earned minus dividends paid',
        examples: [5562000000],
      }),
    ),
    other_shareholders_equity: Type.Optional(
      Type.Number({
        description: 'Represents other not affecting retained earnings gains and looses',
        examples: [163000000],
      }),
    ),
    total_shareholders_equity: Type.Optional(
      Type.Number({
        description:
          "Represents the net worth of a company, which is the amount that would be returned to shareholders if a company's total assets were liquidated, and all of its debts were repaid",
        examples: [63090000000],
      }),
    ),
    additional_paid_in_capital: Type.Optional(
      Type.Number({
        description:
          'Represents the additional paid-in capital, which is the amount shareholders have invested in a company above the par value of its stock',
      }),
    ),
    treasury_stock: Type.Optional(
      Type.Number({
        description:
          'Represents the value of shares that have been repurchased by the company and are held in its treasury',
      }),
    ),
    minority_interest: Type.Optional(
      Type.Number({
        description:
          "Represents the portion of shareholders' equity that is attributable to minority shareholders in a subsidiary company",
      }),
    ),
  },
  {
    ref: 'GetBalanceSheet_200_response_balance_sheet_inner_shareholders_equity',
    description: "Shareholders' equity section of the balance sheet",
  },
)

export type GetBalanceSheet200ResponseBalanceSheetInnerShareholdersEquity = Static<
  typeof GetBalanceSheet200ResponseBalanceSheetInnerShareholdersEquitySchema
>

export const GetBalanceSheet200ResponseBalanceSheetInnerSchema = Type.Object(
  {
    fiscal_date: Type.String({
      description: 'Date of fiscal period ending',
      examples: ['2021-09-30'],
    }),
    year: Type.Optional(Type.Integer({ description: 'Fiscal year', examples: [2022] })),
    assets: Type.Optional(GetBalanceSheet200ResponseBalanceSheetInnerAssetsSchema),
    liabilities: Type.Optional(GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesSchema),
    shareholders_equity: Type.Optional(
      GetBalanceSheet200ResponseBalanceSheetInnerShareholdersEquitySchema,
    ),
  },
  { ref: 'GetBalanceSheet_200_response_balance_sheet_inner' },
)

export type GetBalanceSheet200ResponseBalanceSheetInner = Static<
  typeof GetBalanceSheet200ResponseBalanceSheetInnerSchema
>

export const GetBalanceSheet200ResponseSchema = Type.Object(
  {
    meta: GetBalanceSheet200ResponseMetaSchema,
    balance_sheet: Type.Array(GetBalanceSheet200ResponseBalanceSheetInnerSchema, {
      description: 'Array of balance sheet records',
    }),
  },
  { ref: 'GetBalanceSheet_200_response' },
)

export type GetBalanceSheet200Response = Static<typeof GetBalanceSheet200ResponseSchema>

export const GetBalanceSheetConsolidated200ResponseSchema = Type.Object(
  {
    balance_sheet: Type.Array(BalanceSheetConsolidatedItemSchema, {
      description: 'Balance sheet data',
    }),
    status: Type.Optional(Type.String({ description: 'Response status', examples: ['ok'] })),
  },
  { ref: 'GetBalanceSheetConsolidated_200_response' },
)

export type GetBalanceSheetConsolidated200Response = Static<
  typeof GetBalanceSheetConsolidated200ResponseSchema
>

export const AdvancedRequestValueSchema = Type.Object(
  {
    url: Type.Optional(
      Type.String({
        description: 'Requested url',
        examples: ['/time_series?symbol=AAPL&interval=1min&apikey=demo&outputsize=2'],
      }),
    ),
  },
  { ref: 'advanced_request_value' },
)

export type AdvancedRequestValue = Static<typeof AdvancedRequestValueSchema>

export const Advanced200ResponseSchema = Type.Object(
  {
    code: Type.Optional(Type.Integer({ description: 'HTTP status code', examples: [200] })),
    status: Type.Optional(
      Type.String({ description: 'Status of the request', examples: ['success'] }),
    ),
    data: Type.Optional(
      Type.Record(Type.String(), Type.Object({}), {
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
      }),
    ),
  },
  { ref: 'advanced_200_response' },
)

export type Advanced200Response = Static<typeof Advanced200ResponseSchema>

export const GetTimeSeriesBBands200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['BBANDS - Bollinger Bands®'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
    time_period: Type.Integer({ description: 'Number of periods to average over', examples: [20] }),
    sd: Type.Number({ description: 'Number of standard deviations', examples: [2] }),
    ma_type: Type.String({ description: 'Moving average type', examples: ['SMA'] }),
  },
  {
    ref: 'GetTimeSeriesBBands_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesBBands200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesBBands200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesBBands200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesBBands200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesBBands_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesBBands200ResponseMeta = Static<
  typeof GetTimeSeriesBBands200ResponseMetaSchema
>

export const GetTimeSeriesBBands200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    upper_band: Type.String({ description: 'Upper band value', examples: ['203.36511'] }),
    middle_band: Type.String({ description: 'Middle band value', examples: ['202.04999'] }),
    lower_band: Type.String({ description: 'Lower band value', examples: ['200.73486'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesBBands_200_response_values_inner' },
)

export type GetTimeSeriesBBands200ResponseValuesInner = Static<
  typeof GetTimeSeriesBBands200ResponseValuesInnerSchema
>

export const GetTimeSeriesBBands200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesBBands200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesBBands200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesBBands_200_response' },
)

export type GetTimeSeriesBBands200Response = Static<typeof GetTimeSeriesBBands200ResponseSchema>

export const GetTimeSeriesBeta200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['BETA - Beta'],
    }),
    series_type_1: Type.String({
      description: 'Price type used as the first part of technical indicator',
      examples: ['open'],
    }),
    series_type_2: Type.String({
      description: 'Price type used as the second part of technical indicator',
      examples: ['close'],
    }),
    time_period: Type.Integer({ description: 'Number of periods to average over', examples: [9] }),
  },
  {
    ref: 'GetTimeSeriesBeta_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesBeta200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesBeta200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesBeta200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesBeta200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesBeta_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesBeta200ResponseMeta = Static<typeof GetTimeSeriesBeta200ResponseMetaSchema>

export const GetTimeSeriesBeta200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    beta: Type.String({ description: 'Beta value', examples: ['-0.05742'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesBeta_200_response_values_inner' },
)

export type GetTimeSeriesBeta200ResponseValuesInner = Static<
  typeof GetTimeSeriesBeta200ResponseValuesInnerSchema
>

export const GetTimeSeriesBeta200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesBeta200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesBeta200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesBeta_200_response' },
)

export type GetTimeSeriesBeta200Response = Static<typeof GetTimeSeriesBeta200ResponseSchema>

export const GetBonds200ResponseResultSchema = Type.Object(
  {
    count: Type.Integer({ description: 'Total number of matching instruments', examples: [6] }),
    list: Type.Array(BondResponseItemSchema, { description: 'List of bonds' }),
  },
  { ref: 'GetBonds_200_response_result' },
)

export type GetBonds200ResponseResult = Static<typeof GetBonds200ResponseResultSchema>

export const GetBonds200ResponseSchema = Type.Object(
  {
    result: GetBonds200ResponseResultSchema,
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetBonds_200_response' },
)

export type GetBonds200Response = Static<typeof GetBonds200ResponseSchema>

export const GetTimeSeriesBop200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['BOP - Balance of Power'],
    }),
  },
  {
    ref: 'GetTimeSeriesBop_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesBop200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesBop200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesBop200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesBop200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesBop_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesBop200ResponseMeta = Static<typeof GetTimeSeriesBop200ResponseMetaSchema>

export const GetTimeSeriesBop200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    bop: Type.String({ description: 'Bop value', examples: ['0.27231'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesBop_200_response_values_inner' },
)

export type GetTimeSeriesBop200ResponseValuesInner = Static<
  typeof GetTimeSeriesBop200ResponseValuesInnerSchema
>

export const GetTimeSeriesBop200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesBop200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesBop200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesBop_200_response' },
)

export type GetTimeSeriesBop200Response = Static<typeof GetTimeSeriesBop200ResponseSchema>

export const GetCashFlow200ResponseMetaSchema = Type.Object(
  {
    symbol: Type.String({ description: 'Symbol ticker of instrument', examples: ['AAPL'] }),
    name: Type.String({ description: 'Name of the company', examples: ['Apple Inc'] }),
    currency: Type.String({
      description: 'Currency of the cash flow data according to the ISO 4217 standard',
      examples: ['USD'],
    }),
    exchange: Type.String({
      description: 'Exchange where instrument is traded',
      examples: ['NASDAQ'],
    }),
    mic_code: Type.String({
      description: 'Market identifier code (MIC) under ISO 10383 standard',
      examples: ['XNAS'],
    }),
    exchange_timezone: Type.String({
      description: 'Exchange timezone',
      examples: ['America/New_York'],
    }),
    period: Type.String({
      description: 'Period of the cash flow data (Annual or Quarterly)',
      examples: ['Quarterly'],
    }),
  },
  { ref: 'GetCashFlow_200_response_meta', description: 'Meta information about the response' },
)

export type GetCashFlow200ResponseMeta = Static<typeof GetCashFlow200ResponseMetaSchema>

export const GetCashFlow200ResponseSchema = Type.Object(
  {
    meta: GetCashFlow200ResponseMetaSchema,
    cash_flow: Type.Array(CashFlowStructSchema, { description: 'Cash flow data' }),
  },
  { ref: 'GetCashFlow_200_response' },
)

export type GetCashFlow200Response = Static<typeof GetCashFlow200ResponseSchema>

export const GetCashFlowConsolidated200ResponseSchema = Type.Object(
  {
    cash_flow: Type.Array(CashFlowDataSchema, { description: 'Cash flow data' }),
    status: Type.Optional(Type.String({ description: 'Response status', examples: ['ok'] })),
  },
  { ref: 'GetCashFlowConsolidated_200_response' },
)

export type GetCashFlowConsolidated200Response = Static<
  typeof GetCashFlowConsolidated200ResponseSchema
>

export const GetTimeSeriesCci200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['CCI - Commodity Channel Index'],
    }),
    time_period: Type.Integer({ description: 'Number of periods to average over', examples: [20] }),
  },
  {
    ref: 'GetTimeSeriesCci_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesCci200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesCci200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesCci200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesCci200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesCci_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesCci200ResponseMeta = Static<typeof GetTimeSeriesCci200ResponseMetaSchema>

export const GetTimeSeriesCci200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    cci: Type.String({ description: 'CCI value', examples: ['-122.30794'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesCci_200_response_values_inner' },
)

export type GetTimeSeriesCci200ResponseValuesInner = Static<
  typeof GetTimeSeriesCci200ResponseValuesInnerSchema
>

export const GetTimeSeriesCci200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesCci200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesCci200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesCci_200_response' },
)

export type GetTimeSeriesCci200Response = Static<typeof GetTimeSeriesCci200ResponseSchema>

export const GetTimeSeriesCeil200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['CEIL - CEIL'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
  },
  {
    ref: 'GetTimeSeriesCeil_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesCeil200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesCeil200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesCeil200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesCeil200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesCeil_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesCeil200ResponseMeta = Static<typeof GetTimeSeriesCeil200ResponseMetaSchema>

export const GetTimeSeriesCeil200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    ceil: Type.String({ description: 'Ceil value', examples: ['202.0'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesCeil_200_response_values_inner' },
)

export type GetTimeSeriesCeil200ResponseValuesInner = Static<
  typeof GetTimeSeriesCeil200ResponseValuesInnerSchema
>

export const GetTimeSeriesCeil200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesCeil200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesCeil200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesCeil_200_response' },
)

export type GetTimeSeriesCeil200Response = Static<typeof GetTimeSeriesCeil200ResponseSchema>

export const GetTimeSeriesCmo200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['CMO - Chande Momentum Oscillator'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
    time_period: Type.Integer({ description: 'Number of periods to average over', examples: [9] }),
  },
  {
    ref: 'GetTimeSeriesCmo_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesCmo200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesCmo200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesCmo200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesCmo200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesCmo_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesCmo200ResponseMeta = Static<typeof GetTimeSeriesCmo200ResponseMetaSchema>

export const GetTimeSeriesCmo200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    cmo: Type.String({ description: 'CMO value', examples: ['-71.24979'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesCmo_200_response_values_inner' },
)

export type GetTimeSeriesCmo200ResponseValuesInner = Static<
  typeof GetTimeSeriesCmo200ResponseValuesInnerSchema
>

export const GetTimeSeriesCmo200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesCmo200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesCmo200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesCmo_200_response' },
)

export type GetTimeSeriesCmo200Response = Static<typeof GetTimeSeriesCmo200ResponseSchema>

export const GetCommodities200ResponseSchema = Type.Object(
  {
    count: Type.Integer({ description: 'Count', examples: [100] }),
    data: Type.Array(CommoditiesResponseItemSchema, {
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
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetCommodities_200_response' },
)

export type GetCommodities200Response = Static<typeof GetCommodities200ResponseSchema>

export const GetTimeSeriesCoppock200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['COPPOCK - Coppock Curve'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
    wma_period: Type.Integer({
      description: 'Number of periods for weighted moving average',
      examples: [10],
    }),
    long_roc_period: Type.Integer({
      description: 'Number of periods for long term rate of change',
      examples: [14],
    }),
    short_roc_period: Type.Integer({
      description: 'Number of periods for short term rate of change',
      examples: [11],
    }),
  },
  {
    ref: 'GetTimeSeriesCoppock_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesCoppock200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesCoppock200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesCoppock200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesCoppock200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesCoppock_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesCoppock200ResponseMeta = Static<
  typeof GetTimeSeriesCoppock200ResponseMetaSchema
>

export const GetTimeSeriesCoppock200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    coppock: Type.String({ description: 'Coppock value', examples: ['-1.37253'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesCoppock_200_response_values_inner' },
)

export type GetTimeSeriesCoppock200ResponseValuesInner = Static<
  typeof GetTimeSeriesCoppock200ResponseValuesInnerSchema
>

export const GetTimeSeriesCoppock200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesCoppock200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesCoppock200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesCoppock_200_response' },
)

export type GetTimeSeriesCoppock200Response = Static<typeof GetTimeSeriesCoppock200ResponseSchema>

export const GetTimeSeriesCorrel200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ["CORREL - Pearson's Correlation Coefficient"],
    }),
    series_type_1: Type.String({
      description: 'Price type used as the first part of technical indicator',
      examples: ['open'],
    }),
    series_type_2: Type.String({
      description: 'Price type used as the second part of technical indicator',
      examples: ['close'],
    }),
    time_period: Type.Integer({ description: 'Number of periods to average over', examples: [9] }),
  },
  {
    ref: 'GetTimeSeriesCorrel_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesCorrel200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesCorrel200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesCorrel200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesCorrel200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesCorrel_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesCorrel200ResponseMeta = Static<
  typeof GetTimeSeriesCorrel200ResponseMetaSchema
>

export const GetTimeSeriesCorrel200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    correl: Type.String({ description: 'Correl value', examples: ['0.93282'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesCorrel_200_response_values_inner' },
)

export type GetTimeSeriesCorrel200ResponseValuesInner = Static<
  typeof GetTimeSeriesCorrel200ResponseValuesInnerSchema
>

export const GetTimeSeriesCorrel200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesCorrel200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesCorrel200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesCorrel_200_response' },
)

export type GetTimeSeriesCorrel200Response = Static<typeof GetTimeSeriesCorrel200ResponseSchema>

export const GetCountries200ResponseSchema = Type.Object(
  {
    data: Type.Array(CountryResponseItemSchema, {
      description: 'List of countries with their ISO codes, names, capital, and currency',
    }),
  },
  { ref: 'GetCountries_200_response' },
)

export type GetCountries200Response = Static<typeof GetCountries200ResponseSchema>

export const GetCrossListings200ResponseSchema = Type.Object(
  { result: Type.Optional(CrossListingsResultSchema) },
  { ref: 'GetCrossListings_200_response' },
)

export type GetCrossListings200Response = Static<typeof GetCrossListings200ResponseSchema>

export const GetTimeSeriesCrsi200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['CRSI - ConnorsRSI'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
    rsi_period: Type.Integer({
      description: 'Number of periods for RSI used to calculate price momentum',
      examples: [3],
    }),
    up_down_length: Type.Integer({
      description: 'Number of periods for RSI used to calculate up/down trend',
      examples: [2],
    }),
    percent_rank_period: Type.Integer({
      description: 'Number of periods used to calculate PercentRank',
      examples: [100],
    }),
  },
  {
    ref: 'GetTimeSeriesCrsi_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesCrsi200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesCrsi200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesCrsi200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesCrsi200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesCrsi_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesCrsi200ResponseMeta = Static<typeof GetTimeSeriesCrsi200ResponseMetaSchema>

export const GetTimeSeriesCrsi200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    crsi: Type.String({ description: 'crsi value', examples: ['74.76102'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesCrsi_200_response_values_inner' },
)

export type GetTimeSeriesCrsi200ResponseValuesInner = Static<
  typeof GetTimeSeriesCrsi200ResponseValuesInnerSchema
>

export const GetTimeSeriesCrsi200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesCrsi200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesCrsi200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesCrsi_200_response' },
)

export type GetTimeSeriesCrsi200Response = Static<typeof GetTimeSeriesCrsi200ResponseSchema>

export const GetCryptocurrencies200ResponseSchema = Type.Object(
  {
    count: Type.Integer({ description: 'Count', examples: [100] }),
    data: Type.Array(CryptocurrencyResponseItemSchema, { description: 'List of cryptocurrencies' }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetCryptocurrencies_200_response' },
)

export type GetCryptocurrencies200Response = Static<typeof GetCryptocurrencies200ResponseSchema>

export const GetCryptocurrencyExchanges200ResponseSchema = Type.Object(
  {
    data: Type.Array(CryptocurrencyExchangesResponseItemSchema, {
      description: 'List of cryptocurrency exchanges',
      examples: [
        [{ name: 'Binance' }, { name: 'Coinbase Pro' }, { name: 'Kraken' }, { name: 'OKX' }],
      ],
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetCryptocurrencyExchanges_200_response' },
)

export type GetCryptocurrencyExchanges200Response = Static<
  typeof GetCryptocurrencyExchanges200ResponseSchema
>

export const GetCurrencyConversion200ResponseSchema = Type.Object(
  {
    symbol: Type.String({ description: 'Requested currency symbol', examples: ['USD/JPY'] }),
    rate: Type.Number({
      description: 'Real-time exchange rate for the corresponding symbol',
      examples: [105.12],
    }),
    amount: Type.Optional(
      Type.Number({ description: 'Amount of converted currency', examples: [12824.64] }),
    ),
    timestamp: Type.Integer({ description: 'Unix timestamp of the rate', examples: [1602714051] }),
  },
  { ref: 'GetCurrencyConversion_200_response' },
)

export type GetCurrencyConversion200Response = Static<typeof GetCurrencyConversion200ResponseSchema>

export const GetTimeSeriesDema200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['DEMA - Double Exponential Moving Average'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
    time_period: Type.Integer({ description: 'Number of periods to average over', examples: [9] }),
  },
  {
    ref: 'GetTimeSeriesDema_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesDema200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesDema200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesDema200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesDema200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesDema_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesDema200ResponseMeta = Static<typeof GetTimeSeriesDema200ResponseMetaSchema>

export const GetTimeSeriesDema200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    dema: Type.String({ description: 'Dema value', examples: ['200.93371'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesDema_200_response_values_inner' },
)

export type GetTimeSeriesDema200ResponseValuesInner = Static<
  typeof GetTimeSeriesDema200ResponseValuesInnerSchema
>

export const GetTimeSeriesDema200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesDema200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesDema200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesDema_200_response' },
)

export type GetTimeSeriesDema200Response = Static<typeof GetTimeSeriesDema200ResponseSchema>

export const GetDirectHolders200ResponseMetaSchema = Type.Object(
  {
    symbol: Type.String({ description: 'Ticker symbol of instrument', examples: ['7203'] }),
    name: Type.String({ description: 'Name of symbol', examples: ['Elm Co.'] }),
    currency: Type.String({
      description: 'Currency of the instrument according to the ISO 4217 standard',
      examples: ['SAR'],
    }),
    exchange: Type.String({
      description: 'Exchange where instrument is traded',
      examples: ['Tadawul'],
    }),
    mic_code: Type.String({
      description: 'Market identifier code (MIC) under ISO 10383 standard',
      examples: ['XSAU'],
    }),
    exchange_timezone: Type.String({
      description: 'Timezone of the exchange',
      examples: ['Asia/Riyadh'],
    }),
  },
  {
    ref: 'GetDirectHolders_200_response_meta',
    description: 'Meta information about the financial instrument',
  },
)

export type GetDirectHolders200ResponseMeta = Static<typeof GetDirectHolders200ResponseMetaSchema>

export const GetDirectHolders200ResponseSchema = Type.Object(
  {
    meta: GetDirectHolders200ResponseMetaSchema,
    direct_holders: Type.Array(DirectHolderItemSchema, {
      description: 'List of direct holders for the financial instrument',
    }),
  },
  { ref: 'GetDirectHolders_200_response' },
)

export type GetDirectHolders200Response = Static<typeof GetDirectHolders200ResponseSchema>

export const GetTimeSeriesDiv200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['DIV - Arithmetic Division'],
    }),
    series_type_1: Type.String({
      description: 'Price type used as the first part of technical indicator',
      examples: ['open'],
    }),
    series_type_2: Type.String({
      description: 'Price type used as the second part of technical indicator',
      examples: ['close'],
    }),
  },
  {
    ref: 'GetTimeSeriesDiv_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesDiv200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesDiv200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesDiv200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesDiv200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesDiv_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesDiv200ResponseMeta = Static<typeof GetTimeSeriesDiv200ResponseMetaSchema>

export const GetTimeSeriesDiv200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    div: Type.String({ description: 'Div value', examples: ['1.00201'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesDiv_200_response_values_inner' },
)

export type GetTimeSeriesDiv200ResponseValuesInner = Static<
  typeof GetTimeSeriesDiv200ResponseValuesInnerSchema
>

export const GetTimeSeriesDiv200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesDiv200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesDiv200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesDiv_200_response' },
)

export type GetTimeSeriesDiv200Response = Static<typeof GetTimeSeriesDiv200ResponseSchema>

export const GetDividends200ResponseMetaSchema = Type.Object(
  {
    symbol: Type.Optional(
      Type.String({ description: 'Ticker symbol of instrument', examples: ['AAPL'] }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of symbol', examples: ['Apple Inc'] })),
    currency: Type.Optional(
      Type.String({ description: 'Currency in which instrument is traded', examples: ['USD'] }),
    ),
    exchange: Type.Optional(
      Type.String({ description: 'Exchange where instrument is traded', examples: ['NASDAQ'] }),
    ),
    mic_code: Type.Optional(
      Type.String({
        description: 'Market identifier code (MIC) under ISO 10383 standard',
        examples: ['XNAS'],
      }),
    ),
    exchange_timezone: Type.Optional(
      Type.String({ description: 'Timezone of the exchange', examples: ['America/New_York'] }),
    ),
  },
  {
    ref: 'GetDividends_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetDividends200ResponseMeta = Static<typeof GetDividends200ResponseMetaSchema>

export const GetDividends200ResponseDividendsInnerSchema = Type.Object(
  {
    ex_date: Type.String({ description: 'Stands for the ex date', examples: ['2021-08-06'] }),
    amount: Type.Number({ description: 'Stands for the payment amount', examples: [0.22] }),
  },
  { ref: 'GetDividends_200_response_dividends_inner' },
)

export type GetDividends200ResponseDividendsInner = Static<
  typeof GetDividends200ResponseDividendsInnerSchema
>

export const GetDividends200ResponseSchema = Type.Object(
  {
    meta: GetDividends200ResponseMetaSchema,
    dividends: Type.Array(GetDividends200ResponseDividendsInnerSchema, {
      description: 'List of dividends',
    }),
  },
  { ref: 'GetDividends_200_response' },
)

export type GetDividends200Response = Static<typeof GetDividends200ResponseSchema>

export const GetTimeSeriesDpo200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['DPO - Detrended Price Oscillator'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
    time_period: Type.Integer({ description: 'Number of periods to average over', examples: [21] }),
    centered: Type.Boolean({
      description: 'Specifies if there should be a shift to match the current price',
      examples: [false],
    }),
  },
  {
    ref: 'GetTimeSeriesDpo_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesDpo200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesDpo200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesDpo200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesDpo200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesDpo_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesDpo200ResponseMeta = Static<typeof GetTimeSeriesDpo200ResponseMetaSchema>

export const GetTimeSeriesDpo200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2025-04-01'],
    }),
    dpo: Type.String({ description: 'DPO value', examples: ['-7.99619'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesDpo_200_response_values_inner' },
)

export type GetTimeSeriesDpo200ResponseValuesInner = Static<
  typeof GetTimeSeriesDpo200ResponseValuesInnerSchema
>

export const GetTimeSeriesDpo200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesDpo200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesDpo200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesDpo_200_response' },
)

export type GetTimeSeriesDpo200Response = Static<typeof GetTimeSeriesDpo200ResponseSchema>

export const GetTimeSeriesDx200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['DX - Directional Movement Index'],
    }),
    time_period: Type.Integer({ description: 'Number of periods to average over', examples: [14] }),
  },
  {
    ref: 'GetTimeSeriesDx_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesDx200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesDx200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesDx200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesDx200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesDx_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesDx200ResponseMeta = Static<typeof GetTimeSeriesDx200ResponseMetaSchema>

export const GetTimeSeriesDx200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    dx: Type.String({ description: 'dx value', examples: ['68.70803'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesDx_200_response_values_inner' },
)

export type GetTimeSeriesDx200ResponseValuesInner = Static<
  typeof GetTimeSeriesDx200ResponseValuesInnerSchema
>

export const GetTimeSeriesDx200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesDx200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesDx200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesDx_200_response' },
)

export type GetTimeSeriesDx200Response = Static<typeof GetTimeSeriesDx200ResponseSchema>

export const GetEarliestTimestamp200ResponseSchema = Type.Object(
  {
    datetime: Type.String({
      description: 'Earliest datetime, the format depends on interval',
      examples: ['1980-12-12'],
    }),
    unix_time: Type.Integer({
      description: 'Datetime converted to UNIX timestamp',
      examples: [345479400],
    }),
  },
  { ref: 'GetEarliestTimestamp_200_response' },
)

export type GetEarliestTimestamp200Response = Static<typeof GetEarliestTimestamp200ResponseSchema>

export const GetEarnings200ResponseMetaSchema = Type.Object(
  {
    symbol: Type.String({ description: 'Symbol of the instrument', examples: ['AAPL'] }),
    name: Type.String({ description: 'Name of the company', examples: ['Apple Inc'] }),
    currency: Type.String({
      description: 'Currency in which the instrument is traded',
      examples: ['USD'],
    }),
    exchange: Type.String({
      description: 'Exchange where the instrument is traded',
      examples: ['NASDAQ'],
    }),
    mic_code: Type.String({
      description: 'Market identifier code (MIC) under ISO 10383 standard',
      examples: ['XNAS'],
    }),
    exchange_timezone: Type.String({
      description: 'Timezone of the exchange',
      examples: ['America/New_York'],
    }),
  },
  { ref: 'GetEarnings_200_response_meta', description: 'Metadata about the instrument' },
)

export type GetEarnings200ResponseMeta = Static<typeof GetEarnings200ResponseMetaSchema>

export const GetEarnings200ResponseSchema = Type.Object(
  {
    meta: GetEarnings200ResponseMetaSchema,
    earnings: Type.Array(EarningsItemSchema, { description: 'List of earnings data' }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetEarnings_200_response' },
)

export type GetEarnings200Response = Static<typeof GetEarnings200ResponseSchema>

export const GetEarningsCalendar200ResponseEarningsValueInnerSchema = Type.Object(
  {
    symbol: Type.Optional(
      Type.String({ description: 'Instrument symbol (ticker)', examples: ['BR'] }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Full name of instrument',
        examples: ['Broadridge Financial Solutions Inc'],
      }),
    ),
    currency: Type.Optional(
      Type.String({
        description: 'Currency in which instrument is traded by ISO 4217 standard',
        examples: ['USD'],
      }),
    ),
    exchange: Type.Optional(
      Type.String({ description: 'Exchange where instrument is traded', examples: ['NYSE'] }),
    ),
    mic_code: Type.Optional(
      Type.String({
        description: 'Market identifier code (MIC) under ISO 10383 standard',
        examples: ['XNYS'],
      }),
    ),
    country: Type.Optional(
      Type.String({
        description: 'Country where exchange is located',
        examples: ['United States'],
      }),
    ),
    time: Type.Optional(
      Type.String({
        description:
          'Can be either of the following values: `Pre Market`, `After Hours`, `Time Not Supplied`',
        examples: ['Time Not Supplied'],
      }),
    ),
    eps_estimate: Type.Optional(
      Type.Number({
        description: 'Analyst estimate of the future company earning',
        examples: [1.72],
      }),
    ),
    eps_actual: Type.Optional(
      Type.Number({ description: 'Actual value of reported earning', examples: [1.67] }),
    ),
    difference: Type.Optional(
      Type.Number({
        description: 'Delta between `eps_actual` and `eps_estimate`',
        examples: [-0.05],
      }),
    ),
    surprise_prc: Type.Optional(
      Type.Number({
        description: 'Surprise in percentage of the `eps_actual` related to `eps_estimate`',
        examples: [-2.9],
      }),
    ),
  },
  { ref: 'GetEarningsCalendar_200_response_earnings_value_inner' },
)

export type GetEarningsCalendar200ResponseEarningsValueInner = Static<
  typeof GetEarningsCalendar200ResponseEarningsValueInnerSchema
>

export const GetEarningsCalendar200ResponseSchema = Type.Object(
  {
    earnings: Type.Record(
      Type.String(),
      Type.Array(GetEarningsCalendar200ResponseEarningsValueInnerSchema),
      { description: 'Map of dates to earnings data' },
    ),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetEarningsCalendar_200_response' },
)

export type GetEarningsCalendar200Response = Static<typeof GetEarningsCalendar200ResponseSchema>

export const GetEarningsEstimate200ResponseMetaSchema = Type.Object(
  {
    symbol: Type.String({ description: 'Symbol ticker of the instrument', examples: ['AAPL'] }),
    name: Type.String({ description: 'Name of the instrument', examples: ['Apple Inc'] }),
    currency: Type.String({
      description: 'Currency in which the instrument is traded',
      examples: ['USD'],
    }),
    exchange_timezone: Type.String({
      description: 'Timezone of the exchange',
      examples: ['America/New_York'],
    }),
    exchange: Type.String({
      description: 'Exchange where the instrument is traded',
      examples: ['NASDAQ'],
    }),
    mic_code: Type.String({
      description: 'Market identifier code (MIC) under ISO 10383 standard',
      examples: ['XNGS'],
    }),
    type: Type.String({ description: 'Type of the instrument', examples: ['Common Stock'] }),
  },
  {
    ref: 'GetEarningsEstimate_200_response_meta',
    description: 'Meta information about the symbol',
  },
)

export type GetEarningsEstimate200ResponseMeta = Static<
  typeof GetEarningsEstimate200ResponseMetaSchema
>

export const GetEarningsEstimate200ResponseEarningsEstimateInnerSchema = Type.Object(
  {
    date: Type.String({ description: 'Date of the earnings estimate', examples: ['2022-09-30'] }),
    period: Type.String({
      description:
        'Period of estimation, can be `current_quarter`, `next_quarter`, `current_year`, or `next_year`',
      examples: ['current_quarter'],
    }),
    number_of_analysts: Type.Optional(
      Type.Integer({ description: 'Number of analysts that made the estimation', examples: [27] }),
    ),
    avg_estimate: Type.Optional(
      Type.Number({ description: 'Average estimation across analysts', examples: [1.26] }),
    ),
    low_estimate: Type.Optional(
      Type.Number({ description: 'Lowest estimation given by an analyst', examples: [1.13] }),
    ),
    high_estimate: Type.Optional(
      Type.Number({ description: 'Highest estimation given by an analyst', examples: [1.35] }),
    ),
    year_ago_eps: Type.Optional(
      Type.Number({
        description: "Average estimation of this period's earnings given a year ago",
        examples: [1.24],
      }),
    ),
  },
  { ref: 'GetEarningsEstimate_200_response_earnings_estimate_inner' },
)

export type GetEarningsEstimate200ResponseEarningsEstimateInner = Static<
  typeof GetEarningsEstimate200ResponseEarningsEstimateInnerSchema
>

export const GetEarningsEstimate200ResponseSchema = Type.Object(
  {
    meta: GetEarningsEstimate200ResponseMetaSchema,
    earnings_estimate: Type.Array(GetEarningsEstimate200ResponseEarningsEstimateInnerSchema, {
      description: 'List of earnings estimates',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetEarningsEstimate_200_response' },
)

export type GetEarningsEstimate200Response = Static<typeof GetEarningsEstimate200ResponseSchema>

export const GetEdgarFilingsArchive200ResponseMetaSchema = Type.Object(
  {
    symbol: Type.String({ description: 'Ticker of the company', examples: ['AAPL'] }),
    exchange: Type.String({
      description: 'Exchange name where the company is listed',
      examples: ['NASDAQ'],
    }),
    mic_code: Type.String({
      description: 'Market Identifier Code (MIC) under ISO 10383 standard',
      examples: ['XNGS'],
    }),
    type: Type.String({ description: 'Issue type of the stock', examples: ['Common Stock'] }),
  },
  {
    ref: 'GetEdgarFilingsArchive_200_response_meta',
    description: 'Meta information about the company and listing',
  },
)

export type GetEdgarFilingsArchive200ResponseMeta = Static<
  typeof GetEdgarFilingsArchive200ResponseMetaSchema
>

export const GetEdgarFilingsArchive200ResponseSchema = Type.Object(
  {
    meta: GetEdgarFilingsArchive200ResponseMetaSchema,
    values: Type.Array(EdgarFilingValueSchema, { description: 'List of filings' }),
  },
  { ref: 'GetEdgarFilingsArchive_200_response' },
)

export type GetEdgarFilingsArchive200Response = Static<
  typeof GetEdgarFilingsArchive200ResponseSchema
>

export const GetTimeSeriesEma200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['EMA - Exponential Moving Average'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
    time_period: Type.Integer({ description: 'Number of periods to average over', examples: [9] }),
  },
  {
    ref: 'GetTimeSeriesEma_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesEma200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesEma200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesEma200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesEma200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesEma_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesEma200ResponseMeta = Static<typeof GetTimeSeriesEma200ResponseMetaSchema>

export const GetTimeSeriesEma200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    ema: Type.String({ description: 'EMA value', examples: ['201.38109'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesEma_200_response_values_inner' },
)

export type GetTimeSeriesEma200ResponseValuesInner = Static<
  typeof GetTimeSeriesEma200ResponseValuesInnerSchema
>

export const GetTimeSeriesEma200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesEma200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesEma200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesEma_200_response' },
)

export type GetTimeSeriesEma200Response = Static<typeof GetTimeSeriesEma200ResponseSchema>

export const GetEod200ResponseSchema = Type.Object(
  {
    symbol: Type.String({ description: 'Symbol passed', examples: ['AAPL'] }),
    exchange: Type.String({
      description: 'Exchange where instrument is traded',
      examples: ['NASDAQ'],
    }),
    mic_code: Type.Optional(
      Type.String({
        description: 'Market identifier code (MIC) under ISO 10383 standard',
        examples: ['XNAS'],
      }),
    ),
    currency: Type.Optional(
      Type.String({
        description: 'Currency in which instrument is denominated',
        examples: ['USD'],
      }),
    ),
    datetime: Type.String({
      description:
        'Datetime in defined timezone referring to when the bar with specified interval was opened',
      examples: ['2021-09-16'],
    }),
    close: Type.String({
      description: 'The most recent end of day close price',
      examples: ['148.79'],
    }),
  },
  { ref: 'GetEod_200_response' },
)

export type GetEod200Response = Static<typeof GetEod200ResponseSchema>

export const GetEpsRevisions200ResponseEpsRevisionInnerSchema = Type.Object(
  {
    date: Type.String({ description: 'Date of the EPS estimate', examples: ['2022-09-30'] }),
    period: Type.String({
      description:
        'Period of estimation, can be `current_quarter`, `next_quarter`, `current_year`, or `next_year`',
      examples: ['current_quarter'],
    }),
    up_last_week: Type.Optional(
      Type.Integer({ description: 'Number of up revisions over the last 7 days', examples: [1] }),
    ),
    up_last_month: Type.Optional(
      Type.Integer({ description: 'Number of up revisions over the last 30 days', examples: [5] }),
    ),
    down_last_week: Type.Optional(
      Type.Integer({ description: 'Number of down revisions over the last 7 days', examples: [0] }),
    ),
    down_last_month: Type.Optional(
      Type.Integer({
        description: 'Number of down revisions over the last 30 days',
        examples: [0],
      }),
    ),
  },
  { ref: 'GetEpsRevisions_200_response_eps_revision_inner' },
)

export type GetEpsRevisions200ResponseEpsRevisionInner = Static<
  typeof GetEpsRevisions200ResponseEpsRevisionInnerSchema
>

export const GetEpsRevisions200ResponseSchema = Type.Object(
  {
    meta: GetEarningsEstimate200ResponseMetaSchema,
    eps_revision: Type.Array(GetEpsRevisions200ResponseEpsRevisionInnerSchema, {
      description: 'EPS revision data',
    }),
    status: Type.String({ description: 'Status of the response', examples: ['ok'] }),
  },
  { ref: 'GetEpsRevisions_200_response' },
)

export type GetEpsRevisions200Response = Static<typeof GetEpsRevisions200ResponseSchema>

export const GetEpsTrend200ResponseEpsTrendInnerSchema = Type.Object(
  {
    date: Type.String({ description: 'Date of the estimation', examples: ['2022-09-30'] }),
    period: Type.String({
      description:
        'Period of estimation, can be `current_quarter`, `next_quarter`, `current_year`, or `next_year`',
      examples: ['current_quarter'],
    }),
    current_estimate: Type.Optional(
      Type.Number({ description: 'Actual EPS estimation for the period', examples: [1.26] }),
    ),
    '7_days_ago': Type.Optional(
      Type.Number({ description: 'EPS estimation value 7 days ago', examples: [1.26] }),
    ),
    '30_days_ago': Type.Optional(
      Type.Number({ description: 'EPS estimation value 30 days ago', examples: [1.31] }),
    ),
    '60_days_ago': Type.Optional(
      Type.Number({ description: 'EPS estimation value 60 days ago', examples: [1.32] }),
    ),
    '90_days_ago': Type.Optional(
      Type.Number({ description: 'EPS estimation value 90 days ago', examples: [1.33] }),
    ),
  },
  { ref: 'GetEpsTrend_200_response_eps_trend_inner' },
)

export type GetEpsTrend200ResponseEpsTrendInner = Static<
  typeof GetEpsTrend200ResponseEpsTrendInnerSchema
>

export const GetEpsTrend200ResponseSchema = Type.Object(
  {
    meta: GetEarningsEstimate200ResponseMetaSchema,
    eps_trend: Type.Array(GetEpsTrend200ResponseEpsTrendInnerSchema, {
      description: 'EPS trend data',
    }),
    status: Type.String({ description: 'Status of the response', examples: ['ok'] }),
  },
  { ref: 'GetEpsTrend_200_response' },
)

export type GetEpsTrend200Response = Static<typeof GetEpsTrend200ResponseSchema>

export const GetEtf200ResponseSchema = Type.Object(
  {
    count: Type.Integer({ description: 'Count', examples: [100] }),
    data: Type.Array(EtfResponseItemSchema, { description: 'List of ETFs' }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetEtf_200_response' },
)

export type GetEtf200Response = Static<typeof GetEtf200ResponseSchema>

export const GetETFsFamily200ResponseSchema = Type.Object(
  {
    result: Type.Record(Type.String(), Type.Array(Type.String()), {
      description: 'List of fund families by country',
      examples: [
        {
          India: ['Aberdeen Standard Fund Managers Limited', 'Aditya Birla Sun Life AMC Ltd'],
          'United States': ['Aegon Asset Management UK PLC', 'Ampega Investment GmbH', 'Aviva SpA'],
        },
      ],
    }),
    status: Type.String({ description: 'Status of the response', examples: ['ok'] }),
  },
  { ref: 'GetETFsFamily_200_response' },
)

export type GetETFsFamily200Response = Static<typeof GetETFsFamily200ResponseSchema>

export const GetETFsList200ResponseResultSchema = Type.Object(
  {
    count: Type.Integer({ description: 'Total number of matching funds', examples: [1000] }),
    list: Type.Array(ETFsListResponseItemSchema, { description: 'List of ETFs' }),
  },
  { ref: 'GetETFsList_200_response_result' },
)

export type GetETFsList200ResponseResult = Static<typeof GetETFsList200ResponseResultSchema>

export const GetETFsList200ResponseSchema = Type.Object(
  {
    result: GetETFsList200ResponseResultSchema,
    status: Type.String({ description: 'Status of the response', examples: ['ok'] }),
  },
  { ref: 'GetETFsList_200_response' },
)

export type GetETFsList200Response = Static<typeof GetETFsList200ResponseSchema>

export const GetETFsType200ResponseSchema = Type.Object(
  {
    result: Type.Record(Type.String(), Type.Array(Type.String()), {
      description: 'List of fund types by country',
      examples: [
        {
          Singapore: ['Property - Indirect Asia', 'Sector Equity Water'],
          'United States': ['Asia-Pacific ex-Japan Equity', 'EUR Flexible Allocation - Global'],
        },
      ],
    }),
    status: Type.String({ description: 'Status of the response', examples: ['ok'] }),
  },
  { ref: 'GetETFsType_200_response' },
)

export type GetETFsType200Response = Static<typeof GetETFsType200ResponseSchema>

export const GetETFsWorld200ResponseEtfSummarySchema = Type.Object(
  {
    symbol: Type.String({
      description: 'All available fund types segmented by country',
      examples: ['IVV'],
    }),
    name: Type.String({ description: 'Fund name', examples: ['iShares Core S&P 500 ETF'] }),
    fund_family: Type.Optional(
      Type.String({
        description: 'Investment company that manages the fund',
        examples: ['iShares'],
      }),
    ),
    fund_type: Type.Optional(
      Type.String({ description: 'Type of the fund', examples: ['Large Blend'] }),
    ),
    currency: Type.Optional(
      Type.String({ description: 'Currency of fund price', examples: ['USD'] }),
    ),
    share_class_inception_date: Type.Optional(
      Type.String({
        description:
          'The date from which the fund started operations and the returns are calculated',
        examples: ['2000-11-13'],
      }),
    ),
    ytd_return: Type.Optional(
      Type.Number({
        description:
          'Percentage of profit of the fund since the first trading day of the current calendar year',
        examples: [-0.0537],
      }),
    ),
    expense_ratio_net: Type.Optional(
      Type.Number({
        description:
          "Percentage of ETF assets steered toward a fund's operating expenses and fund management fees",
        examples: [-0.004],
      }),
    ),
    yield: Type.Optional(
      Type.Number({
        description:
          "Income returned to its investors through interest and dividends generated by the fund's investments",
        examples: [0.0133],
      }),
    ),
    nav: Type.Optional(
      Type.Number({
        description: 'Net Asset Value: fund value minus liabilities',
        examples: [413.24],
      }),
    ),
    last_price: Type.Optional(
      Type.Number({ description: 'Last price of the fund', examples: [413.24] }),
    ),
    turnover_rate: Type.Optional(
      Type.Number({
        description: 'Percentage rate at which ETF replaces its holdings on investment every year',
        examples: [0.04],
      }),
    ),
    net_assets: Type.Optional(
      Type.Integer({
        description: 'Total assets of a fund minus its total liabilities',
        examples: [753409982464],
      }),
    ),
    overview: Type.Optional(
      Type.String({
        description: 'Description of the fund',
        examples: ["The investment seeks to track the performance of the Standard & Poor's 500..."],
      }),
    ),
  },
  { ref: 'GetETFsWorld_200_response_etf_summary', description: 'A brief summary of a etf' },
)

export type GetETFsWorld200ResponseEtfSummary = Static<
  typeof GetETFsWorld200ResponseEtfSummarySchema
>

export const GetETFsWorld200ResponseEtfPerformanceTrailingReturnsInnerSchema = Type.Object(
  {
    period: Type.Optional(
      Type.String({ description: 'Period of trailing returns', examples: ['ytd'] }),
    ),
    share_class_return: Type.Optional(
      Type.Number({
        description: 'Fund returns (%) generated over a given period',
        examples: [-0.0751],
      }),
    ),
    category_return: Type.Optional(
      Type.Number({
        description: 'Same category average returns (%) generated over a given period',
        examples: [0.1484],
      }),
    ),
  },
  { ref: 'GetETFsWorld_200_response_etf_performance_trailing_returns_inner' },
)

export type GetETFsWorld200ResponseEtfPerformanceTrailingReturnsInner = Static<
  typeof GetETFsWorld200ResponseEtfPerformanceTrailingReturnsInnerSchema
>

export const GetETFsWorld200ResponseEtfPerformanceAnnualTotalReturnsInnerSchema = Type.Object(
  {
    year: Type.Optional(Type.Integer({ description: 'Year of total returns', examples: [2021] })),
    share_class_return: Type.Optional(
      Type.Number({
        description: 'Fund total returns (%) generated over a given year',
        examples: [0.2866],
      }),
    ),
    category_return: Type.Optional(
      Type.Number({
        description: 'Same category average total returns (%) generated over a given year',
        examples: [0],
      }),
    ),
  },
  { ref: 'GetETFsWorld_200_response_etf_performance_annual_total_returns_inner' },
)

export type GetETFsWorld200ResponseEtfPerformanceAnnualTotalReturnsInner = Static<
  typeof GetETFsWorld200ResponseEtfPerformanceAnnualTotalReturnsInnerSchema
>

export const GetETFsWorld200ResponseEtfPerformanceSchema = Type.Object(
  {
    trailing_returns: Type.Optional(
      Type.Array(GetETFsWorld200ResponseEtfPerformanceTrailingReturnsInnerSchema, {
        description:
          'Performance returns of the fund and its category over various trailing time periods',
      }),
    ),
    annual_total_returns: Type.Optional(
      Type.Array(GetETFsWorld200ResponseEtfPerformanceAnnualTotalReturnsInnerSchema, {
        description: 'Fund and category total returns (%) for each calendar year',
      }),
    ),
  },
  {
    ref: 'GetETFsWorld_200_response_etf_performance',
    description: 'Detailed performance of a etf',
  },
)

export type GetETFsWorld200ResponseEtfPerformance = Static<
  typeof GetETFsWorld200ResponseEtfPerformanceSchema
>

export const GetETFsWorld200ResponseEtfRiskVolatilityMeasuresInnerSchema = Type.Object(
  {
    period: Type.Optional(
      Type.String({ description: 'Period of a measure', examples: ['3_year'] }),
    ),
    alpha: Type.Optional(Type.Number({ description: 'Alpha score of a fund', examples: [-0.03] })),
    alpha_category: Type.Optional(
      Type.Number({ description: "Average alpha score of a fund's category", examples: [-0.02] }),
    ),
    beta: Type.Optional(Type.Number({ description: 'Beta score of a fund', examples: [1] })),
    beta_category: Type.Optional(
      Type.Number({ description: "Average beta score of a fund's category", examples: [0.01] }),
    ),
    mean_annual_return: Type.Optional(
      Type.Number({ description: 'Mean annual return of a fund', examples: [1.58] }),
    ),
    mean_annual_return_category: Type.Optional(
      Type.Number({
        description: "Average mean annual return of a fund's category",
        examples: [0.01],
      }),
    ),
    r_squared: Type.Optional(
      Type.Number({ description: 'R-squared metric of a fund', examples: [100] }),
    ),
    r_squared_category: Type.Optional(
      Type.Number({
        description: "Average r-squared metric of a fund's category",
        examples: [0.95],
      }),
    ),
    std: Type.Optional(
      Type.Number({ description: 'Standard deviation of a fund', examples: [18.52] }),
    ),
    std_category: Type.Optional(
      Type.Number({
        description: "Average standard deviation of a fund's category",
        examples: [0.19],
      }),
    ),
    sharpe_ratio: Type.Optional(
      Type.Number({ description: 'Sharpe ratio of a fund', examples: [0.95] }),
    ),
    sharpe_ratio_category: Type.Optional(
      Type.Number({ description: "Average sharpe ratio of a fund's category", examples: [0.01] }),
    ),
    treynor_ratio: Type.Optional(
      Type.Number({ description: 'Treynor ratio of a fund', examples: [17.41] }),
    ),
    treynor_ratio_category: Type.Optional(
      Type.Number({ description: "Average treynor ratio of a fund's category", examples: [0.16] }),
    ),
  },
  { ref: 'GetETFsWorld_200_response_etf_risk_volatility_measures_inner' },
)

export type GetETFsWorld200ResponseEtfRiskVolatilityMeasuresInner = Static<
  typeof GetETFsWorld200ResponseEtfRiskVolatilityMeasuresInnerSchema
>

export const GetETFsWorld200ResponseEtfRiskValuationMetricsSchema = Type.Object(
  {
    price_to_earnings: Type.Optional(
      Type.Number({ description: 'Fund price to earnings metric', examples: [26.46] }),
    ),
    price_to_book: Type.Optional(
      Type.Number({ description: 'Fund price to book metric', examples: [4.42] }),
    ),
    price_to_sales: Type.Optional(
      Type.Number({ description: 'Fund price to sales metric', examples: [2.96] }),
    ),
    price_to_cashflow: Type.Optional(
      Type.Number({ description: 'Fund price to cashflow metric', examples: [17.57] }),
    ),
  },
  {
    ref: 'GetETFsWorld_200_response_etf_risk_valuation_metrics',
    description: 'Valuation ratios and metrics of the fund and its category',
  },
)

export type GetETFsWorld200ResponseEtfRiskValuationMetrics = Static<
  typeof GetETFsWorld200ResponseEtfRiskValuationMetricsSchema
>

export const GetETFsWorld200ResponseEtfRiskSchema = Type.Object(
  {
    volatility_measures: Type.Optional(
      Type.Array(GetETFsWorld200ResponseEtfRiskVolatilityMeasuresInnerSchema, {
        description:
          'Risk and volatility statistics of the fund and its category over different periods',
      }),
    ),
    valuation_metrics: Type.Optional(GetETFsWorld200ResponseEtfRiskValuationMetricsSchema),
  },
  { ref: 'GetETFsWorld_200_response_etf_risk', description: 'Risk metrics of a etf' },
)

export type GetETFsWorld200ResponseEtfRisk = Static<typeof GetETFsWorld200ResponseEtfRiskSchema>

export const GetETFsWorld200ResponseEtfCompositionMajorMarketSectorsInnerSchema = Type.Object(
  {
    sector: Type.Optional(
      Type.String({ description: 'Sector category of a fund exposure', examples: ['Technology'] }),
    ),
    weight: Type.Optional(
      Type.Number({ description: 'Weight of a fund exposure in a sector', examples: [0.2424] }),
    ),
  },
  { ref: 'GetETFsWorld_200_response_etf_composition_major_market_sectors_inner' },
)

export type GetETFsWorld200ResponseEtfCompositionMajorMarketSectorsInner = Static<
  typeof GetETFsWorld200ResponseEtfCompositionMajorMarketSectorsInnerSchema
>

export const GetETFsWorld200ResponseEtfCompositionCountryAllocationInnerSchema = Type.Object(
  {
    country: Type.Optional(
      Type.String({ description: 'Country name', examples: ['United Kingdom'] }),
    ),
    allocation: Type.Optional(
      Type.Number({
        description: "Percentages of a fund's net assets distributed to securities of the country",
        examples: [0.9855],
      }),
    ),
  },
  { ref: 'GetETFsWorld_200_response_etf_composition_country_allocation_inner' },
)

export type GetETFsWorld200ResponseEtfCompositionCountryAllocationInner = Static<
  typeof GetETFsWorld200ResponseEtfCompositionCountryAllocationInnerSchema
>

export const GetETFsWorld200ResponseEtfCompositionAssetAllocationSchema = Type.Object(
  {
    cash: Type.Optional(
      Type.Number({
        description: 'Percentage of overall portfolio composition in cash',
        examples: [0.0004],
      }),
    ),
    stocks: Type.Optional(
      Type.Number({
        description: 'Percentage of overall portfolio composition in stocks',
        examples: [0.9996],
      }),
    ),
    preferred_stocks: Type.Optional(
      Type.Number({
        description: 'Percentage of overall portfolio composition in preferred stocks',
        examples: [0],
      }),
    ),
    convertables: Type.Optional(
      Type.Number({
        description: 'Percentage of overall portfolio composition in convertable securities',
        examples: [0],
      }),
    ),
    bonds: Type.Optional(
      Type.Number({
        description: 'Percentage of overall portfolio composition in bond',
        examples: [0],
      }),
    ),
    others: Type.Optional(
      Type.Number({
        description: 'Percentage of overall portfolio composition in other forms of holding',
        examples: [0],
      }),
    ),
  },
  {
    ref: 'GetETFsWorld_200_response_etf_composition_asset_allocation',
    description:
      'Asset allocation of a fund by different asset classes and their respective weights',
  },
)

export type GetETFsWorld200ResponseEtfCompositionAssetAllocation = Static<
  typeof GetETFsWorld200ResponseEtfCompositionAssetAllocationSchema
>

export const GetETFsWorld200ResponseEtfCompositionTopHoldingsInnerSchema = Type.Object(
  {
    symbol: Type.Optional(
      Type.String({ description: 'Symbol ticker of a holding instrument', examples: ['AAPL'] }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Name of a holding instrument', examples: ['Apple Inc'] }),
    ),
    exchange: Type.Optional(
      Type.String({ description: 'Exchange where instrument is traded', examples: ['NASDAQ'] }),
    ),
    mic_code: Type.Optional(
      Type.String({
        description: 'Market Identifier Code (MIC) under ISO 10383 standard',
        examples: ['XNAS'],
      }),
    ),
    weight: Type.Optional(
      Type.Number({
        description: 'Weight of a holding instrument in overall portfolio composition',
        examples: [0.0592],
      }),
    ),
  },
  { ref: 'GetETFsWorld_200_response_etf_composition_top_holdings_inner' },
)

export type GetETFsWorld200ResponseEtfCompositionTopHoldingsInner = Static<
  typeof GetETFsWorld200ResponseEtfCompositionTopHoldingsInnerSchema
>

export const GetETFsWorld200ResponseEtfCompositionBondBreakdownAverageMaturitySchema = Type.Object(
  {
    fund: Type.Optional(
      Type.Number({ description: 'Average maturity of bond holding of a fund', examples: [6.65] }),
    ),
    category: Type.Optional(
      Type.Number({
        description: 'Average maturity of bond holding of funds in the same category',
        examples: [7.81],
      }),
    ),
  },
  {
    ref: 'GetETFsWorld_200_response_etf_composition_bond_breakdown_average_maturity',
    description: 'Average credit rating of bond holding of a fund',
  },
)

export type GetETFsWorld200ResponseEtfCompositionBondBreakdownAverageMaturity = Static<
  typeof GetETFsWorld200ResponseEtfCompositionBondBreakdownAverageMaturitySchema
>

export const GetETFsWorld200ResponseEtfCompositionBondBreakdownAverageDurationSchema = Type.Object(
  {
    fund: Type.Optional(
      Type.Number({ description: 'Average duration of bond holding of a fund', examples: [5.72] }),
    ),
    category: Type.Optional(
      Type.Number({
        description: 'Average duration of bond holding of funds in the same category',
        examples: [5.64],
      }),
    ),
  },
  {
    ref: 'GetETFsWorld_200_response_etf_composition_bond_breakdown_average_duration',
    description: 'Average duration of bond holding of a fund',
  },
)

export type GetETFsWorld200ResponseEtfCompositionBondBreakdownAverageDuration = Static<
  typeof GetETFsWorld200ResponseEtfCompositionBondBreakdownAverageDurationSchema
>

export const GetETFsWorld200ResponseEtfCompositionBondBreakdownCreditQualityInnerSchema =
  Type.Object(
    {
      grade: Type.Optional(
        Type.String({
          description: 'Rating of bond holding of a fund from AAA to below B',
          examples: ['AAA'],
        }),
      ),
      weight: Type.Optional(
        Type.Number({ description: 'Weight of bond holding in fund portfolio', examples: [0] }),
      ),
    },
    { ref: 'GetETFsWorld_200_response_etf_composition_bond_breakdown_credit_quality_inner' },
  )

export type GetETFsWorld200ResponseEtfCompositionBondBreakdownCreditQualityInner = Static<
  typeof GetETFsWorld200ResponseEtfCompositionBondBreakdownCreditQualityInnerSchema
>

export const GetETFsWorld200ResponseEtfCompositionBondBreakdownSchema = Type.Object(
  {
    average_maturity: Type.Optional(
      GetETFsWorld200ResponseEtfCompositionBondBreakdownAverageMaturitySchema,
    ),
    average_duration: Type.Optional(
      GetETFsWorld200ResponseEtfCompositionBondBreakdownAverageDurationSchema,
    ),
    credit_quality: Type.Optional(
      Type.Array(GetETFsWorld200ResponseEtfCompositionBondBreakdownCreditQualityInnerSchema, {
        description:
          'Breakdown of the fund’s bond holdings by credit rating and their respective portfolio weights',
      }),
    ),
  },
  {
    ref: 'GetETFsWorld_200_response_etf_composition_bond_breakdown',
    description: 'Breakdown of the fund’s portfolio by bond holding characteristics',
  },
)

export type GetETFsWorld200ResponseEtfCompositionBondBreakdown = Static<
  typeof GetETFsWorld200ResponseEtfCompositionBondBreakdownSchema
>

export const GetETFsWorld200ResponseEtfCompositionSchema = Type.Object(
  {
    major_market_sectors: Type.Optional(
      Type.Array(GetETFsWorld200ResponseEtfCompositionMajorMarketSectorsInnerSchema, {
        description:
          'Breakdown of the fund’s portfolio by major industry sectors and their respective weights',
      }),
    ),
    country_allocation: Type.Optional(
      Type.Array(GetETFsWorld200ResponseEtfCompositionCountryAllocationInnerSchema, {
        description: 'Breakdown of the fund’s portfolio by country and their respective weights',
      }),
    ),
    asset_allocation: Type.Optional(GetETFsWorld200ResponseEtfCompositionAssetAllocationSchema),
    top_holdings: Type.Optional(
      Type.Array(GetETFsWorld200ResponseEtfCompositionTopHoldingsInnerSchema, {
        description:
          'Top holdings of a fund with their respective weights in the overall portfolio composition',
      }),
    ),
    bond_breakdown: Type.Optional(GetETFsWorld200ResponseEtfCompositionBondBreakdownSchema),
  },
  { ref: 'GetETFsWorld_200_response_etf_composition', description: 'Composition of a etf' },
)

export type GetETFsWorld200ResponseEtfComposition = Static<
  typeof GetETFsWorld200ResponseEtfCompositionSchema
>

export const GetETFsWorld200ResponseEtfSchema = Type.Object(
  {
    summary: Type.Optional(GetETFsWorld200ResponseEtfSummarySchema),
    performance: Type.Optional(GetETFsWorld200ResponseEtfPerformanceSchema),
    risk: Type.Optional(GetETFsWorld200ResponseEtfRiskSchema),
    composition: Type.Optional(GetETFsWorld200ResponseEtfCompositionSchema),
  },
  { ref: 'GetETFsWorld_200_response_etf', description: 'Etf information' },
)

export type GetETFsWorld200ResponseEtf = Static<typeof GetETFsWorld200ResponseEtfSchema>

export const GetETFsWorld200ResponseSchema = Type.Object(
  {
    etf: GetETFsWorld200ResponseEtfSchema,
    status: Type.String({ description: 'Status of the response', examples: ['ok'] }),
  },
  { ref: 'GetETFsWorld_200_response' },
)

export type GetETFsWorld200Response = Static<typeof GetETFsWorld200ResponseSchema>

export const GetETFsWorldComposition200ResponseEtfCompositionSchema = Type.Object(
  {
    major_market_sectors: Type.Optional(
      Type.Array(GetETFsWorld200ResponseEtfCompositionMajorMarketSectorsInnerSchema, {
        description:
          'Breakdown of the fund’s portfolio by major industry sectors and their respective weights',
      }),
    ),
    country_allocation: Type.Optional(
      Type.Array(GetETFsWorld200ResponseEtfCompositionCountryAllocationInnerSchema, {
        description: 'Breakdown of the fund’s portfolio by country and their respective weights',
      }),
    ),
    asset_allocation: Type.Optional(GetETFsWorld200ResponseEtfCompositionAssetAllocationSchema),
    top_holdings: Type.Optional(
      Type.Array(GetETFsWorld200ResponseEtfCompositionTopHoldingsInnerSchema, {
        description:
          'Top holdings of a fund with their respective weights in the overall portfolio composition',
      }),
    ),
    bond_breakdown: Type.Optional(GetETFsWorld200ResponseEtfCompositionBondBreakdownSchema),
  },
  {
    ref: 'GetETFsWorldComposition_200_response_etf_composition',
    description: 'Composition of a etf',
  },
)

export type GetETFsWorldComposition200ResponseEtfComposition = Static<
  typeof GetETFsWorldComposition200ResponseEtfCompositionSchema
>

export const GetETFsWorldComposition200ResponseEtfSchema = Type.Object(
  { composition: Type.Optional(GetETFsWorldComposition200ResponseEtfCompositionSchema) },
  { ref: 'GetETFsWorldComposition_200_response_etf', description: 'Etf information' },
)

export type GetETFsWorldComposition200ResponseEtf = Static<
  typeof GetETFsWorldComposition200ResponseEtfSchema
>

export const GetETFsWorldComposition200ResponseSchema = Type.Object(
  {
    etf: GetETFsWorldComposition200ResponseEtfSchema,
    status: Type.String({ description: 'Status of the response', examples: ['ok'] }),
  },
  { ref: 'GetETFsWorldComposition_200_response' },
)

export type GetETFsWorldComposition200Response = Static<
  typeof GetETFsWorldComposition200ResponseSchema
>

export const GetETFsWorldPerformance200ResponseEtfPerformanceSchema = Type.Object(
  {
    trailing_returns: Type.Optional(
      Type.Array(GetETFsWorld200ResponseEtfPerformanceTrailingReturnsInnerSchema, {
        description:
          'Performance returns of the fund and its category over various trailing time periods',
      }),
    ),
    annual_total_returns: Type.Optional(
      Type.Array(GetETFsWorld200ResponseEtfPerformanceAnnualTotalReturnsInnerSchema, {
        description: 'Fund and category total returns (%) for each calendar year',
      }),
    ),
  },
  {
    ref: 'GetETFsWorldPerformance_200_response_etf_performance',
    description: 'Detailed performance of a etf',
  },
)

export type GetETFsWorldPerformance200ResponseEtfPerformance = Static<
  typeof GetETFsWorldPerformance200ResponseEtfPerformanceSchema
>

export const GetETFsWorldPerformance200ResponseEtfSchema = Type.Object(
  { performance: Type.Optional(GetETFsWorldPerformance200ResponseEtfPerformanceSchema) },
  { ref: 'GetETFsWorldPerformance_200_response_etf', description: 'Etf information' },
)

export type GetETFsWorldPerformance200ResponseEtf = Static<
  typeof GetETFsWorldPerformance200ResponseEtfSchema
>

export const GetETFsWorldPerformance200ResponseSchema = Type.Object(
  {
    etf: GetETFsWorldPerformance200ResponseEtfSchema,
    status: Type.String({ description: 'Status of the response', examples: ['ok'] }),
  },
  { ref: 'GetETFsWorldPerformance_200_response' },
)

export type GetETFsWorldPerformance200Response = Static<
  typeof GetETFsWorldPerformance200ResponseSchema
>

export const GetETFsWorldRisk200ResponseEtfRiskSchema = Type.Object(
  {
    volatility_measures: Type.Optional(
      Type.Array(GetETFsWorld200ResponseEtfRiskVolatilityMeasuresInnerSchema, {
        description:
          'Risk and volatility statistics of the fund and its category over different periods',
      }),
    ),
    valuation_metrics: Type.Optional(GetETFsWorld200ResponseEtfRiskValuationMetricsSchema),
  },
  { ref: 'GetETFsWorldRisk_200_response_etf_risk', description: 'Risk metrics of a etf' },
)

export type GetETFsWorldRisk200ResponseEtfRisk = Static<
  typeof GetETFsWorldRisk200ResponseEtfRiskSchema
>

export const GetETFsWorldRisk200ResponseEtfSchema = Type.Object(
  { risk: Type.Optional(GetETFsWorldRisk200ResponseEtfRiskSchema) },
  { ref: 'GetETFsWorldRisk_200_response_etf', description: 'Etf information' },
)

export type GetETFsWorldRisk200ResponseEtf = Static<typeof GetETFsWorldRisk200ResponseEtfSchema>

export const GetETFsWorldRisk200ResponseSchema = Type.Object(
  {
    etf: GetETFsWorldRisk200ResponseEtfSchema,
    status: Type.String({ description: 'Status of the response', examples: ['ok'] }),
  },
  { ref: 'GetETFsWorldRisk_200_response' },
)

export type GetETFsWorldRisk200Response = Static<typeof GetETFsWorldRisk200ResponseSchema>

export const GetETFsWorldSummary200ResponseEtfSummarySchema = Type.Object(
  {
    symbol: Type.String({
      description: 'All available fund types segmented by country',
      examples: ['IVV'],
    }),
    name: Type.String({ description: 'Fund name', examples: ['iShares Core S&P 500 ETF'] }),
    fund_family: Type.Optional(
      Type.String({
        description: 'Investment company that manages the fund',
        examples: ['iShares'],
      }),
    ),
    fund_type: Type.Optional(
      Type.String({ description: 'Type of the fund', examples: ['Large Blend'] }),
    ),
    currency: Type.Optional(
      Type.String({ description: 'Currency of fund price', examples: ['USD'] }),
    ),
    share_class_inception_date: Type.Optional(
      Type.String({
        description:
          'The date from which the fund started operations and the returns are calculated',
        examples: ['2000-11-13'],
      }),
    ),
    ytd_return: Type.Optional(
      Type.Number({
        description:
          'Percentage of profit of the fund since the first trading day of the current calendar year',
        examples: [-0.0537],
      }),
    ),
    expense_ratio_net: Type.Optional(
      Type.Number({
        description:
          "Percentage of ETF assets steered toward a fund's operating expenses and fund management fees",
        examples: [-0.004],
      }),
    ),
    yield: Type.Optional(
      Type.Number({
        description:
          "Income returned to its investors through interest and dividends generated by the fund's investments",
        examples: [0.0133],
      }),
    ),
    nav: Type.Optional(
      Type.Number({
        description: 'Net Asset Value: fund value minus liabilities',
        examples: [413.24],
      }),
    ),
    last_price: Type.Optional(
      Type.Number({ description: 'Last price of the fund', examples: [413.24] }),
    ),
    turnover_rate: Type.Optional(
      Type.Number({
        description: 'Percentage rate at which ETF replaces its holdings on investment every year',
        examples: [0.04],
      }),
    ),
    net_assets: Type.Optional(
      Type.Integer({
        description: 'Total assets of a fund minus its total liabilities',
        examples: [753409982464],
      }),
    ),
    overview: Type.Optional(
      Type.String({
        description: 'Description of the fund',
        examples: ["The investment seeks to track the performance of the Standard & Poor's 500..."],
      }),
    ),
  },
  { ref: 'GetETFsWorldSummary_200_response_etf_summary', description: 'A brief summary of a ETF' },
)

export type GetETFsWorldSummary200ResponseEtfSummary = Static<
  typeof GetETFsWorldSummary200ResponseEtfSummarySchema
>

export const GetETFsWorldSummary200ResponseEtfSchema = Type.Object(
  { summary: Type.Optional(GetETFsWorldSummary200ResponseEtfSummarySchema) },
  { ref: 'GetETFsWorldSummary_200_response_etf', description: 'Etf information' },
)

export type GetETFsWorldSummary200ResponseEtf = Static<
  typeof GetETFsWorldSummary200ResponseEtfSchema
>

export const GetETFsWorldSummary200ResponseSchema = Type.Object(
  {
    etf: GetETFsWorldSummary200ResponseEtfSchema,
    status: Type.String({ description: 'Status of the response', examples: ['ok'] }),
  },
  { ref: 'GetETFsWorldSummary_200_response' },
)

export type GetETFsWorldSummary200Response = Static<typeof GetETFsWorldSummary200ResponseSchema>

export const GetExchangeRate200ResponseSchema = Type.Object(
  {
    symbol: Type.String({ description: 'Requested currency symbol', examples: ['USD/JPY'] }),
    rate: Type.Number({
      description: 'Real-time exchange rate for the corresponding symbol',
      examples: [105.12],
    }),
    timestamp: Type.Integer({ description: 'Unix timestamp of the rate', examples: [1602714051] }),
  },
  { ref: 'GetExchangeRate_200_response' },
)

export type GetExchangeRate200Response = Static<typeof GetExchangeRate200ResponseSchema>

export const GetExchangeSchedule200ResponseSchema = Type.Object(
  { data: Type.Array(ExchangeScheduleResponseItemSchema) },
  { ref: 'GetExchangeSchedule_200_response' },
)

export type GetExchangeSchedule200Response = Static<typeof GetExchangeSchedule200ResponseSchema>

export const GetExchanges200ResponseSchema = Type.Object(
  {
    data: Type.Array(ExchangesResponseItemSchema, { description: 'List of exchanges' }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetExchanges_200_response' },
)

export type GetExchanges200Response = Static<typeof GetExchanges200ResponseSchema>

export const GetTimeSeriesExp200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['EXP - Exponential'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
  },
  {
    ref: 'GetTimeSeriesExp_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesExp200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesExp200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesExp200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesExp200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesExp_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesExp200ResponseMeta = Static<typeof GetTimeSeriesExp200ResponseMetaSchema>

export const GetTimeSeriesExp200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    exp: Type.String({ description: 'Exp value', examples: ['2.0649375034375067e+87'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesExp_200_response_values_inner' },
)

export type GetTimeSeriesExp200ResponseValuesInner = Static<
  typeof GetTimeSeriesExp200ResponseValuesInnerSchema
>

export const GetTimeSeriesExp200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesExp200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesExp200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesExp_200_response' },
)

export type GetTimeSeriesExp200Response = Static<typeof GetTimeSeriesExp200ResponseSchema>

export const GetTimeSeriesFloor200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['FLOOR - FLOOR'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
  },
  {
    ref: 'GetTimeSeriesFloor_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesFloor200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesFloor200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesFloor200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesFloor200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesFloor_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesFloor200ResponseMeta = Static<
  typeof GetTimeSeriesFloor200ResponseMetaSchema
>

export const GetTimeSeriesFloor200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    floor: Type.String({ description: 'Floor value', examples: ['201.0'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesFloor_200_response_values_inner' },
)

export type GetTimeSeriesFloor200ResponseValuesInner = Static<
  typeof GetTimeSeriesFloor200ResponseValuesInnerSchema
>

export const GetTimeSeriesFloor200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesFloor200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesFloor200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesFloor_200_response' },
)

export type GetTimeSeriesFloor200Response = Static<typeof GetTimeSeriesFloor200ResponseSchema>

export const GetForexPairs200ResponseSchema = Type.Object(
  {
    count: Type.Integer({ description: 'Count', examples: [100] }),
    data: Type.Array(ForexResponseItemSchema, { description: 'List of forex pairs' }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetForexPairs_200_response' },
)

export type GetForexPairs200Response = Static<typeof GetForexPairs200ResponseSchema>

export const GetFundHolders200ResponseMetaSchema = Type.Object(
  {
    symbol: Type.String({ description: 'Ticker symbol of instrument', examples: ['AAPL'] }),
    name: Type.String({ description: 'Name of symbol', examples: ['Apple Inc'] }),
    currency: Type.String({
      description: 'Currency of the instrument according to the ISO 4217 standard',
      examples: ['USD'],
    }),
    exchange: Type.String({
      description: 'Exchange where instrument is traded',
      examples: ['NASDAQ'],
    }),
    mic_code: Type.String({
      description: 'Market identifier code (MIC) under ISO 10383 standard',
      examples: ['XNAS'],
    }),
    exchange_timezone: Type.String({
      description: 'Timezone of the exchange',
      examples: ['America/New_York'],
    }),
  },
  {
    ref: 'GetFundHolders_200_response_meta',
    description: 'Meta information about the financial instrument',
  },
)

export type GetFundHolders200ResponseMeta = Static<typeof GetFundHolders200ResponseMetaSchema>

export const GetFundHolders200ResponseSchema = Type.Object(
  {
    meta: GetFundHolders200ResponseMetaSchema,
    fund_holders: Type.Array(FundHolderItemSchema, {
      description: 'List of fund holders for the financial instrument',
    }),
  },
  { ref: 'GetFundHolders_200_response' },
)

export type GetFundHolders200Response = Static<typeof GetFundHolders200ResponseSchema>

export const GetFunds200ResponseResultSchema = Type.Object(
  {
    count: Type.Integer({ description: 'Total number of matching instruments', examples: [84799] }),
    list: Type.Array(FundResponseItemSchema, { description: 'List of funds' }),
  },
  { ref: 'GetFunds_200_response_result' },
)

export type GetFunds200ResponseResult = Static<typeof GetFunds200ResponseResultSchema>

export const GetFunds200ResponseSchema = Type.Object(
  {
    result: GetFunds200ResponseResultSchema,
    status: Type.String({ description: 'Status of the response', examples: ['ok'] }),
  },
  { ref: 'GetFunds_200_response' },
)

export type GetFunds200Response = Static<typeof GetFunds200ResponseSchema>

export const GetGrowthEstimates200ResponseGrowthEstimatesSchema = Type.Object(
  {
    current_quarter: Type.Optional(
      Type.Number({
        description:
          'Estimated EPS growth for the current quarter vs a year ago, as a decimal (0.1 = 10%)',
        examples: [0.016],
      }),
    ),
    next_quarter: Type.Optional(
      Type.Number({
        description:
          'Estimated EPS growth for the next quarter vs a year ago, as a decimal (0.1 = 10%)',
        examples: [0.01],
      }),
    ),
    current_year: Type.Optional(
      Type.Number({
        description:
          'Estimated EPS growth for the current fiscal year vs a year ago, as a decimal (0.1 = 10%)',
        examples: [0.087],
      }),
    ),
    next_year: Type.Optional(
      Type.Number({
        description:
          'Estimated EPS growth for the next fiscal year vs a year ago, as a decimal (0.1 = 10%)',
        examples: [0.055999998],
      }),
    ),
    next_5_years_pa: Type.Optional(
      Type.Number({
        description:
          "Estimated annual EPS growth over the next 5 years, as a decimal (0.1 = 10%). Derived from consensus EPS estimates for the current and next fiscal year, converging to the company's historical 5-year growth; not a separate long-term analyst consensus. `null` if fewer than 3 analysts cover the company.",
        examples: [0.094799995],
      }),
    ),
    past_5_years_pa: Type.Optional(
      Type.Number({
        description: 'Annual EPS growth over the past 5 years, as a decimal (0.1 = 10%)',
        examples: [0.23867],
      }),
    ),
  },
  { ref: 'GetGrowthEstimates_200_response_growth_estimates', description: 'Growth estimates data' },
)

export type GetGrowthEstimates200ResponseGrowthEstimates = Static<
  typeof GetGrowthEstimates200ResponseGrowthEstimatesSchema
>

export const GetGrowthEstimates200ResponseSchema = Type.Object(
  {
    meta: GetEarningsEstimate200ResponseMetaSchema,
    growth_estimates: Type.Optional(GetGrowthEstimates200ResponseGrowthEstimatesSchema),
    status: Type.String({ description: 'Status of the request', examples: ['ok'] }),
  },
  { ref: 'GetGrowthEstimates_200_response' },
)

export type GetGrowthEstimates200Response = Static<typeof GetGrowthEstimates200ResponseSchema>

export const GetTimeSeriesHeikinashiCandles200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['HEIKINASHICANDLES - Heikin-Ashi Candles'],
    }),
  },
  {
    ref: 'GetTimeSeriesHeikinashiCandles_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesHeikinashiCandles200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesHeikinashiCandles200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesHeikinashiCandles200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({
      indicator: Type.Optional(GetTimeSeriesHeikinashiCandles200ResponseMetaIndicatorSchema),
    }),
  ],
  {
    ref: 'GetTimeSeriesHeikinashiCandles_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesHeikinashiCandles200ResponseMeta = Static<
  typeof GetTimeSeriesHeikinashiCandles200ResponseMetaSchema
>

export const GetTimeSeriesHeikinashiCandles200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    heikinhighs: Type.String({ description: 'Heikin-Ashi highs value', examples: ['201.25599'] }),
    heikinopens: Type.String({ description: 'Heikin-Ashi opens value', examples: ['200.9825'] }),
    heikincloses: Type.String({ description: 'Heikin-Ashi closes value', examples: ['201.02449'] }),
    heikinlows: Type.String({ description: 'Heikin-Ashi lows value', examples: ['200.85199'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesHeikinashiCandles_200_response_values_inner' },
)

export type GetTimeSeriesHeikinashiCandles200ResponseValuesInner = Static<
  typeof GetTimeSeriesHeikinashiCandles200ResponseValuesInnerSchema
>

export const GetTimeSeriesHeikinashiCandles200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesHeikinashiCandles200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesHeikinashiCandles200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesHeikinashiCandles_200_response' },
)

export type GetTimeSeriesHeikinashiCandles200Response = Static<
  typeof GetTimeSeriesHeikinashiCandles200ResponseSchema
>

export const GetTimeSeriesHlc3200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['HLC3 - High, Low, Close Average Values'],
    }),
  },
  {
    ref: 'GetTimeSeriesHlc3_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesHlc3200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesHlc3200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesHlc3200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesHlc3200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesHlc3_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesHlc3200ResponseMeta = Static<typeof GetTimeSeriesHlc3200ResponseMetaSchema>

export const GetTimeSeriesHlc3200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    hlc3: Type.String({ description: 'hlc3 value', examples: ['201.05266'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesHlc3_200_response_values_inner' },
)

export type GetTimeSeriesHlc3200ResponseValuesInner = Static<
  typeof GetTimeSeriesHlc3200ResponseValuesInnerSchema
>

export const GetTimeSeriesHlc3200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesHlc3200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesHlc3200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesHlc3_200_response' },
)

export type GetTimeSeriesHlc3200Response = Static<typeof GetTimeSeriesHlc3200ResponseSchema>

export const GetTimeSeriesHtDcPeriod200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['HT_DCPERIOD - Hilbert Transform Dominant Cycle Period'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
  },
  {
    ref: 'GetTimeSeriesHtDcPeriod_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesHtDcPeriod200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesHtDcPeriod200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesHtDcPeriod200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({
      indicator: Type.Optional(GetTimeSeriesHtDcPeriod200ResponseMetaIndicatorSchema),
    }),
  ],
  {
    ref: 'GetTimeSeriesHtDcPeriod_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesHtDcPeriod200ResponseMeta = Static<
  typeof GetTimeSeriesHtDcPeriod200ResponseMetaSchema
>

export const GetTimeSeriesHtDcPeriod200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    ht_dcperiod: Type.String({ description: 'ht_dcperiod value', examples: ['28.12565'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesHtDcPeriod_200_response_values_inner' },
)

export type GetTimeSeriesHtDcPeriod200ResponseValuesInner = Static<
  typeof GetTimeSeriesHtDcPeriod200ResponseValuesInnerSchema
>

export const GetTimeSeriesHtDcPeriod200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesHtDcPeriod200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesHtDcPeriod200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesHtDcPeriod_200_response' },
)

export type GetTimeSeriesHtDcPeriod200Response = Static<
  typeof GetTimeSeriesHtDcPeriod200ResponseSchema
>

export const GetTimeSeriesHtDcPhase200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['HT_DCPHASE - Hilbert Transform Dominant Cycle Phase'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
  },
  {
    ref: 'GetTimeSeriesHtDcPhase_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesHtDcPhase200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesHtDcPhase200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesHtDcPhase200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesHtDcPhase200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesHtDcPhase_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesHtDcPhase200ResponseMeta = Static<
  typeof GetTimeSeriesHtDcPhase200ResponseMetaSchema
>

export const GetTimeSeriesHtDcPhase200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    ht_dcphase: Type.String({ description: 'HT_DCPHASE value', examples: ['-38.50975'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesHtDcPhase_200_response_values_inner' },
)

export type GetTimeSeriesHtDcPhase200ResponseValuesInner = Static<
  typeof GetTimeSeriesHtDcPhase200ResponseValuesInnerSchema
>

export const GetTimeSeriesHtDcPhase200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesHtDcPhase200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesHtDcPhase200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesHtDcPhase_200_response' },
)

export type GetTimeSeriesHtDcPhase200Response = Static<
  typeof GetTimeSeriesHtDcPhase200ResponseSchema
>

export const GetTimeSeriesHtPhasor200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['HT_PHASOR - Hilbert Transform Phasor Components'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
  },
  {
    ref: 'GetTimeSeriesHtPhasor_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesHtPhasor200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesHtPhasor200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesHtPhasor200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesHtPhasor200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesHtPhasor_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesHtPhasor200ResponseMeta = Static<
  typeof GetTimeSeriesHtPhasor200ResponseMetaSchema
>

export const GetTimeSeriesHtPhasor200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    in_phase: Type.String({ description: 'In_phase value', examples: ['-0.56826'] }),
    quadrature: Type.String({ description: 'Quadrature value', examples: ['-0.43318'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesHtPhasor_200_response_values_inner' },
)

export type GetTimeSeriesHtPhasor200ResponseValuesInner = Static<
  typeof GetTimeSeriesHtPhasor200ResponseValuesInnerSchema
>

export const GetTimeSeriesHtPhasor200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesHtPhasor200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesHtPhasor200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesHtPhasor_200_response' },
)

export type GetTimeSeriesHtPhasor200Response = Static<typeof GetTimeSeriesHtPhasor200ResponseSchema>

export const GetTimeSeriesHtSine200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['HT_SINE - Hilbert Transform SineWave'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
  },
  {
    ref: 'GetTimeSeriesHtSine_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesHtSine200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesHtSine200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesHtSine200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesHtSine200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesHtSine_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesHtSine200ResponseMeta = Static<
  typeof GetTimeSeriesHtSine200ResponseMetaSchema
>

export const GetTimeSeriesHtSine200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    ht_sine: Type.String({ description: 'ht_sine value', examples: ['-0.62265'] }),
    ht_leadsine: Type.String({ description: 'ht_leadsine value', examples: ['0.11303'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesHtSine_200_response_values_inner' },
)

export type GetTimeSeriesHtSine200ResponseValuesInner = Static<
  typeof GetTimeSeriesHtSine200ResponseValuesInnerSchema
>

export const GetTimeSeriesHtSine200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesHtSine200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesHtSine200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesHtSine_200_response' },
)

export type GetTimeSeriesHtSine200Response = Static<typeof GetTimeSeriesHtSine200ResponseSchema>

export const GetTimeSeriesHtTrendline200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['HT_TRENDLINE - Hilbert Transform Instantaneous Trendline'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
  },
  {
    ref: 'GetTimeSeriesHtTrendline_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesHtTrendline200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesHtTrendline200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesHtTrendline200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({
      indicator: Type.Optional(GetTimeSeriesHtTrendline200ResponseMetaIndicatorSchema),
    }),
  ],
  {
    ref: 'GetTimeSeriesHtTrendline_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesHtTrendline200ResponseMeta = Static<
  typeof GetTimeSeriesHtTrendline200ResponseMetaSchema
>

export const GetTimeSeriesHtTrendline200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    ht_trendline: Type.String({ description: 'HT_TRENDLINE value', examples: ['202.26597'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesHtTrendline_200_response_values_inner' },
)

export type GetTimeSeriesHtTrendline200ResponseValuesInner = Static<
  typeof GetTimeSeriesHtTrendline200ResponseValuesInnerSchema
>

export const GetTimeSeriesHtTrendline200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesHtTrendline200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesHtTrendline200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesHtTrendline_200_response' },
)

export type GetTimeSeriesHtTrendline200Response = Static<
  typeof GetTimeSeriesHtTrendline200ResponseSchema
>

export const GetTimeSeriesHtTrendMode200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['HT_TRENDMODE - Hilbert Transform Trend vs Cycle Mode'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
  },
  {
    ref: 'GetTimeSeriesHtTrendMode_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesHtTrendMode200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesHtTrendMode200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesHtTrendMode200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({
      indicator: Type.Optional(GetTimeSeriesHtTrendMode200ResponseMetaIndicatorSchema),
    }),
  ],
  {
    ref: 'GetTimeSeriesHtTrendMode_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesHtTrendMode200ResponseMeta = Static<
  typeof GetTimeSeriesHtTrendMode200ResponseMetaSchema
>

export const GetTimeSeriesHtTrendMode200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    ht_trendmode: Type.String({ description: 'ht_trendmode value', examples: ['0'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesHtTrendMode_200_response_values_inner' },
)

export type GetTimeSeriesHtTrendMode200ResponseValuesInner = Static<
  typeof GetTimeSeriesHtTrendMode200ResponseValuesInnerSchema
>

export const GetTimeSeriesHtTrendMode200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesHtTrendMode200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesHtTrendMode200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesHtTrendMode_200_response' },
)

export type GetTimeSeriesHtTrendMode200Response = Static<
  typeof GetTimeSeriesHtTrendMode200ResponseSchema
>

export const GetTimeSeriesIchimoku200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['ICHIMOKU - Ichimoku Kinkō Hyō'],
    }),
    conversion_line_period: Type.Integer({
      description: 'The time period used for generating the conversation line',
      examples: [9],
    }),
    base_line_period: Type.Integer({
      description: 'The time period used for generating the base line',
      examples: [26],
    }),
    leading_span_b_period: Type.Integer({
      description: 'The time period used for generating the leading span B line',
      examples: [52],
    }),
    lagging_span_period: Type.Integer({
      description: 'The time period used for generating the lagging span line',
      examples: [26],
    }),
    include_ahead_span_period: Type.Boolean({
      description: 'Indicates whether to include ahead span period',
      examples: [true],
    }),
  },
  {
    ref: 'GetTimeSeriesIchimoku_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesIchimoku200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesIchimoku200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesIchimoku200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesIchimoku200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesIchimoku_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesIchimoku200ResponseMeta = Static<
  typeof GetTimeSeriesIchimoku200ResponseMetaSchema
>

export const GetTimeSeriesIchimoku200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    tenkan_sen: Type.Optional(
      Type.String({ description: 'Tenkan-sen value', examples: ['200.33'] }),
    ),
    kijun_sen: Type.Optional(Type.String({ description: 'Kijun-sen value', examples: ['201.42'] })),
    senkou_span_a: Type.String({ description: 'Senkou span A value', examples: ['201.49'] }),
    senkou_span_b: Type.String({ description: 'Senkou span B value', examples: ['200.35501'] }),
    chikou_span: Type.Optional(
      Type.String({ description: 'Chikou span value', examples: ['199.95499'] }),
    ),
  },
  { ref: 'GetTimeSeriesIchimoku_200_response_values_inner' },
)

export type GetTimeSeriesIchimoku200ResponseValuesInner = Static<
  typeof GetTimeSeriesIchimoku200ResponseValuesInnerSchema
>

export const GetTimeSeriesIchimoku200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesIchimoku200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesIchimoku200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesIchimoku_200_response' },
)

export type GetTimeSeriesIchimoku200Response = Static<typeof GetTimeSeriesIchimoku200ResponseSchema>

export const GetIncomeStatement200ResponseMetaSchema = Type.Object(
  {
    symbol: Type.String({ description: 'Symbol ticker of the instrument', examples: ['AAPL'] }),
    name: Type.String({ description: 'Name of the company', examples: ['Apple Inc'] }),
    currency: Type.String({
      description: 'Currency of the instrument according to the ISO 4217 standard',
      examples: ['USD'],
    }),
    exchange: Type.String({
      description: 'Exchange where the instrument is traded',
      examples: ['NASDAQ'],
    }),
    mic_code: Type.String({
      description: 'Market identifier code (MIC) under ISO 10383 standard',
      examples: ['XNAS'],
    }),
    exchange_timezone: Type.String({
      description: 'Exchange timezone',
      examples: ['America/New_York'],
    }),
    period: Type.String({
      description: 'Period of the income statement (Annual or Quarterly)',
      examples: ['Quarterly'],
    }),
  },
  {
    ref: 'GetIncomeStatement_200_response_meta',
    description: 'Meta information about the instrument',
  },
)

export type GetIncomeStatement200ResponseMeta = Static<
  typeof GetIncomeStatement200ResponseMetaSchema
>

export const GetIncomeStatement200ResponseSchema = Type.Object(
  {
    meta: GetIncomeStatement200ResponseMetaSchema,
    income_statement: Type.Optional(
      Type.Array(IncomeStatementBlockSchema, { description: 'Income statement data' }),
    ),
  },
  { ref: 'GetIncomeStatement_200_response' },
)

export type GetIncomeStatement200Response = Static<typeof GetIncomeStatement200ResponseSchema>

export const GetIncomeStatementConsolidated200ResponseSchema = Type.Object(
  {
    income_statement: Type.Optional(
      Type.Array(IncomeStatementItemSchema, { description: 'Income statement data' }),
    ),
    status: Type.Optional(Type.String({ description: 'Response status', examples: ['ok'] })),
  },
  { ref: 'GetIncomeStatementConsolidated_200_response' },
)

export type GetIncomeStatementConsolidated200Response = Static<
  typeof GetIncomeStatementConsolidated200ResponseSchema
>

export const GetInsiderTransactions200ResponseMetaSchema = Type.Object(
  {
    symbol: Type.String({ description: 'Ticker symbol of instrument', examples: ['AAPL'] }),
    name: Type.String({ description: 'Name of the company', examples: ['Apple Inc'] }),
    currency: Type.String({
      description: 'Currency of the instrument according to the ISO 4217 standard',
      examples: ['USD'],
    }),
    exchange: Type.String({
      description: 'Exchange where instrument is traded',
      examples: ['NASDAQ'],
    }),
    mic_code: Type.String({
      description: 'Market identifier code (MIC) under ISO 10383 standard',
      examples: ['XNAS'],
    }),
    exchange_timezone: Type.String({
      description: 'Timezone of the exchange',
      examples: ['America/New_York'],
    }),
  },
  { ref: 'GetInsiderTransactions_200_response_meta', description: 'Metadata about the instrument' },
)

export type GetInsiderTransactions200ResponseMeta = Static<
  typeof GetInsiderTransactions200ResponseMetaSchema
>

export const GetInsiderTransactions200ResponseInsiderTransactionsInnerSchema = Type.Object(
  {
    full_name: Type.String({
      description:
        'Full name of an individual, including first name, middle name, last name, and suffix',
      examples: ['ADAMS KATHERINE L'],
    }),
    position: Type.String({
      description: 'Job position of insider',
      examples: ['General Counsel'],
    }),
    date_reported: Type.String({
      description: 'Date the transaction was reported',
      examples: ['2021-05-03'],
    }),
    is_direct: Type.Optional(
      Type.Boolean({ description: '`true` if direct, `false` if indirect', examples: [true] }),
    ),
    shares: Type.Optional(
      Type.Integer({
        description: 'As per report the number of shares acquired or disposed of the transaction',
        examples: [17000],
      }),
    ),
    value: Type.Optional(
      Type.Integer({
        description:
          'Represents the value of transaction, calculated as price multiplied by the volume',
        examples: [2257631],
      }),
    ),
    description: Type.String({
      description: 'Exact price or price range of the transaction if available',
      examples: ['Sale at price 132.57 - 133.93 per share.'],
    }),
  },
  { ref: 'GetInsiderTransactions_200_response_insider_transactions_inner' },
)

export type GetInsiderTransactions200ResponseInsiderTransactionsInner = Static<
  typeof GetInsiderTransactions200ResponseInsiderTransactionsInnerSchema
>

export const GetInsiderTransactions200ResponseSchema = Type.Object(
  {
    meta: GetInsiderTransactions200ResponseMetaSchema,
    insider_transactions: Type.Array(
      GetInsiderTransactions200ResponseInsiderTransactionsInnerSchema,
      { description: 'List of insider transactions' },
    ),
  },
  { ref: 'GetInsiderTransactions_200_response' },
)

export type GetInsiderTransactions200Response = Static<
  typeof GetInsiderTransactions200ResponseSchema
>

export const GetInstitutionalHolders200ResponseSchema = Type.Object(
  {
    meta: GetFundHolders200ResponseMetaSchema,
    institutional_holders: Type.Array(InstitutionalHolderItemSchema, {
      description: 'List of institutional holders for the financial instrument',
    }),
  },
  { ref: 'GetInstitutionalHolders_200_response' },
)

export type GetInstitutionalHolders200Response = Static<
  typeof GetInstitutionalHolders200ResponseSchema
>

export const GetInstrumentType200ResponseSchema = Type.Object(
  {
    result: Type.Array(Type.String(), {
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
    status: Type.String({ description: 'Status of the response', examples: ['ok'] }),
  },
  { ref: 'GetInstrumentType_200_response' },
)

export type GetInstrumentType200Response = Static<typeof GetInstrumentType200ResponseSchema>

export const GetIntervals200ResponseSchema = Type.Object(
  {
    data: Type.Array(Type.String(), {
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
    status: Type.String({ description: 'Status of the response', examples: ['ok'] }),
  },
  { ref: 'GetIntervals_200_response' },
)

export type GetIntervals200Response = Static<typeof GetIntervals200ResponseSchema>

export const GetIpoCalendar200ResponseValueInnerSchema = Type.Object(
  {
    symbol: Type.String({ description: 'Ticker of the company', examples: ['DWACU'] }),
    name: Type.String({
      description: 'Name of the company',
      examples: ['Digital World Acquisition Corp.'],
    }),
    exchange: Type.String({
      description: 'Exchange name where the company is listed',
      examples: ['NASDAQ'],
    }),
    mic_code: Type.String({
      description: 'Market Identifier Code (MIC) under ISO 10383 standard',
      examples: ['XNAS'],
    }),
    price_range_low: Type.Optional(
      Type.Number({
        description: 'The lower bound of stock price range if available',
        examples: [10],
      }),
    ),
    price_range_high: Type.Optional(
      Type.Number({
        description: 'The upper bound of stock price range if available',
        examples: [10],
      }),
    ),
    offer_price: Type.Optional(
      Type.Number({ description: 'Initial offer price if available', examples: [0] }),
    ),
    currency: Type.String({ description: 'Currency of the stock', examples: ['USD'] }),
    shares: Type.Optional(
      Type.Integer({ description: 'Number of shares, if available', examples: [0] }),
    ),
  },
  { ref: 'GetIpoCalendar_200_response_value_inner' },
)

export type GetIpoCalendar200ResponseValueInner = Static<
  typeof GetIpoCalendar200ResponseValueInnerSchema
>

export const GetTimeSeriesKama200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ["KAMA - Kaufman's Adaptive Moving Average"],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
    time_period: Type.Integer({ description: 'Number of periods to average over', examples: [9] }),
  },
  {
    ref: 'GetTimeSeriesKama_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesKama200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesKama200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesKama200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesKama200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesKama_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesKama200ResponseMeta = Static<typeof GetTimeSeriesKama200ResponseMetaSchema>

export const GetTimeSeriesKama200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    kama: Type.String({ description: 'Kama value', examples: ['201.06741'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesKama_200_response_values_inner' },
)

export type GetTimeSeriesKama200ResponseValuesInner = Static<
  typeof GetTimeSeriesKama200ResponseValuesInnerSchema
>

export const GetTimeSeriesKama200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesKama200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesKama200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesKama_200_response' },
)

export type GetTimeSeriesKama200Response = Static<typeof GetTimeSeriesKama200ResponseSchema>

export const GetTimeSeriesKeltner200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['KELTNER - Keltner Channels'],
    }),
    time_period: Type.Integer({ description: 'Number of periods to average over', examples: [20] }),
    atr_time_period: Type.Integer({
      description: 'The time period used for calculating the Average True Range',
      examples: [10],
    }),
    multiplier: Type.Integer({
      description: "The factor used to adjust the indicator's sensitivity",
      examples: [2],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
    ma_type: Type.String({ description: 'The type of moving average used', examples: ['SMA'] }),
  },
  {
    ref: 'GetTimeSeriesKeltner_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesKeltner200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesKeltner200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesKeltner200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesKeltner200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesKeltner_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesKeltner200ResponseMeta = Static<
  typeof GetTimeSeriesKeltner200ResponseMetaSchema
>

export const GetTimeSeriesKeltner200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    upper_line: Type.String({ description: 'Upper line value', examples: ['202.25298'] }),
    middle_line: Type.String({ description: 'Middle line value', examples: ['201.80985'] }),
    lower_line: Type.String({ description: 'Lower line value', examples: ['201.36672'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesKeltner_200_response_values_inner' },
)

export type GetTimeSeriesKeltner200ResponseValuesInner = Static<
  typeof GetTimeSeriesKeltner200ResponseValuesInnerSchema
>

export const GetTimeSeriesKeltner200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesKeltner200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesKeltner200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesKeltner_200_response' },
)

export type GetTimeSeriesKeltner200Response = Static<typeof GetTimeSeriesKeltner200ResponseSchema>

export const GetKeyExecutives200ResponseMetaSchema = Type.Object(
  {
    symbol: Type.String({ description: 'Ticker symbol of instrument', examples: ['AAPL'] }),
    name: Type.String({ description: 'Name of the company', examples: ['Apple Inc'] }),
    currency: Type.String({
      description: 'Currency code in which the instrument is denominated',
      examples: ['USD'],
    }),
    exchange: Type.String({
      description: 'Exchange where instrument is traded',
      examples: ['NASDAQ'],
    }),
    mic_code: Type.String({
      description: 'Market identifier code (MIC) under ISO 10383 standard',
      examples: ['XNAS'],
    }),
    exchange_timezone: Type.String({
      description: 'Timezone of the exchange',
      examples: ['America/New_York'],
    }),
  },
  {
    ref: 'GetKeyExecutives_200_response_meta',
    description: 'Meta information about the instrument',
  },
)

export type GetKeyExecutives200ResponseMeta = Static<typeof GetKeyExecutives200ResponseMetaSchema>

export const GetKeyExecutives200ResponseKeyExecutivesInnerSchema = Type.Object(
  {
    name: Type.String({
      description:
        'Full name of an executive, including first name, middle name, last name, and suffix',
      examples: ['Mr. Timothy D. Cook'],
    }),
    title: Type.String({ description: 'Refers to job title', examples: ['CEO & Director'] }),
    age: Type.Optional(
      Type.Integer({ description: 'Current age of an executive if available', examples: [59] }),
    ),
    year_born: Type.Optional(
      Type.Integer({ description: 'Year of birth of an executive if available', examples: [1961] }),
    ),
    pay: Type.Optional(
      Type.Integer({
        description: 'Total salary of an executive if available',
        examples: [14769259],
      }),
    ),
  },
  { ref: 'GetKeyExecutives_200_response_key_executives_inner' },
)

export type GetKeyExecutives200ResponseKeyExecutivesInner = Static<
  typeof GetKeyExecutives200ResponseKeyExecutivesInnerSchema
>

export const GetKeyExecutives200ResponseSchema = Type.Object(
  {
    meta: GetKeyExecutives200ResponseMetaSchema,
    key_executives: Type.Optional(
      Type.Array(GetKeyExecutives200ResponseKeyExecutivesInnerSchema, {
        description: 'List of key executives',
      }),
    ),
  },
  { ref: 'GetKeyExecutives_200_response' },
)

export type GetKeyExecutives200Response = Static<typeof GetKeyExecutives200ResponseSchema>

export const GetTimeSeriesKst200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['KST - Know Sure Thing'],
    }),
    roc_period_1: Type.Integer({
      description: 'The time period for the first Rate of Change calculation',
      examples: [10],
    }),
    roc_period_2: Type.Integer({
      description: 'The time period for the second Rate of Change calculation',
      examples: [15],
    }),
    roc_period_3: Type.Integer({
      description: 'The time period for the third Rate of Change calculation',
      examples: [20],
    }),
    roc_period_4: Type.Integer({
      description: 'The time period for the forth Rate of Change calculation',
      examples: [30],
    }),
    sma_period_1: Type.Integer({
      description: 'The time period for the first Simple Moving Average',
      examples: [10],
    }),
    sma_period_2: Type.Integer({
      description: 'The time period for the second Simple Moving Average',
      examples: [10],
    }),
    sma_period_3: Type.Integer({
      description: 'The time period for the third Simple Moving Average',
      examples: [10],
    }),
    sma_period_4: Type.Integer({
      description: 'The time period for the forth Simple Moving Average',
      examples: [15],
    }),
    signal_period: Type.Integer({
      description: 'The time period used for generating the signal line',
      examples: [9],
    }),
  },
  {
    ref: 'GetTimeSeriesKst_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesKst200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesKst200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesKst200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesKst200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesKst_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesKst200ResponseMeta = Static<typeof GetTimeSeriesKst200ResponseMetaSchema>

export const GetTimeSeriesKst200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    kst: Type.String({ description: 'KST value', examples: ['-4.58644'] }),
    kst_signal: Type.String({ description: 'KST signal value', examples: ['-2.05236'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesKst_200_response_values_inner' },
)

export type GetTimeSeriesKst200ResponseValuesInner = Static<
  typeof GetTimeSeriesKst200ResponseValuesInnerSchema
>

export const GetTimeSeriesKst200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesKst200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesKst200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesKst_200_response' },
)

export type GetTimeSeriesKst200Response = Static<typeof GetTimeSeriesKst200ResponseSchema>

export const GetLastChanges200ResponsePaginationSchema = Type.Object(
  {
    current_page: Type.Integer({ description: 'Current page number', examples: [1] }),
    per_page: Type.Integer({ description: 'Records per page', examples: [30] }),
  },
  { ref: 'GetLastChanges_200_response_pagination', description: 'Pagination information' },
)

export type GetLastChanges200ResponsePagination = Static<
  typeof GetLastChanges200ResponsePaginationSchema
>

export const GetLastChanges200ResponseSchema = Type.Object(
  {
    pagination: GetLastChanges200ResponsePaginationSchema,
    data: Type.Array(LastChangeResponseItemSchema, {
      description: 'Data contains the list of last changes',
    }),
  },
  { ref: 'GetLastChanges_200_response' },
)

export type GetLastChanges200Response = Static<typeof GetLastChanges200ResponseSchema>

export const GetTimeSeriesLinearReg200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['LINEARREG - Linear Regression'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
    time_period: Type.Integer({ description: 'Number of periods to average over', examples: [9] }),
  },
  {
    ref: 'GetTimeSeriesLinearReg_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesLinearReg200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesLinearReg200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesLinearReg200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesLinearReg200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesLinearReg_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesLinearReg200ResponseMeta = Static<
  typeof GetTimeSeriesLinearReg200ResponseMetaSchema
>

export const GetTimeSeriesLinearReg200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    linearreg: Type.String({ description: 'linearreg value', examples: ['200.79327'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesLinearReg_200_response_values_inner' },
)

export type GetTimeSeriesLinearReg200ResponseValuesInner = Static<
  typeof GetTimeSeriesLinearReg200ResponseValuesInnerSchema
>

export const GetTimeSeriesLinearReg200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesLinearReg200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesLinearReg200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesLinearReg_200_response' },
)

export type GetTimeSeriesLinearReg200Response = Static<
  typeof GetTimeSeriesLinearReg200ResponseSchema
>

export const GetTimeSeriesLinearRegAngle200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['LINEARREGANGLE - Linear Regression Angle'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
    time_period: Type.Integer({ description: 'Number of periods to average over', examples: [9] }),
  },
  {
    ref: 'GetTimeSeriesLinearRegAngle_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesLinearRegAngle200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesLinearRegAngle200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesLinearRegAngle200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({
      indicator: Type.Optional(GetTimeSeriesLinearRegAngle200ResponseMetaIndicatorSchema),
    }),
  ],
  {
    ref: 'GetTimeSeriesLinearRegAngle_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesLinearRegAngle200ResponseMeta = Static<
  typeof GetTimeSeriesLinearRegAngle200ResponseMetaSchema
>

export const GetTimeSeriesLinearRegAngle200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    linearregangle: Type.String({
      description: 'Linear regression angle value',
      examples: ['-8.79357'],
    }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesLinearRegAngle_200_response_values_inner' },
)

export type GetTimeSeriesLinearRegAngle200ResponseValuesInner = Static<
  typeof GetTimeSeriesLinearRegAngle200ResponseValuesInnerSchema
>

export const GetTimeSeriesLinearRegAngle200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesLinearRegAngle200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesLinearRegAngle200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesLinearRegAngle_200_response' },
)

export type GetTimeSeriesLinearRegAngle200Response = Static<
  typeof GetTimeSeriesLinearRegAngle200ResponseSchema
>

export const GetTimeSeriesLinearRegIntercept200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['LINEARREGINTERCEPT - Linear Regression Intercept'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
    time_period: Type.Integer({ description: 'Number of periods to average over', examples: [9] }),
  },
  {
    ref: 'GetTimeSeriesLinearRegIntercept_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesLinearRegIntercept200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesLinearRegIntercept200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesLinearRegIntercept200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({
      indicator: Type.Optional(GetTimeSeriesLinearRegIntercept200ResponseMetaIndicatorSchema),
    }),
  ],
  {
    ref: 'GetTimeSeriesLinearRegIntercept_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesLinearRegIntercept200ResponseMeta = Static<
  typeof GetTimeSeriesLinearRegIntercept200ResponseMetaSchema
>

export const GetTimeSeriesLinearRegIntercept200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    linearregintercept: Type.String({
      description: 'Linear Regression Intercept value',
      examples: ['202.03082'],
    }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesLinearRegIntercept_200_response_values_inner' },
)

export type GetTimeSeriesLinearRegIntercept200ResponseValuesInner = Static<
  typeof GetTimeSeriesLinearRegIntercept200ResponseValuesInnerSchema
>

export const GetTimeSeriesLinearRegIntercept200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesLinearRegIntercept200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesLinearRegIntercept200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesLinearRegIntercept_200_response' },
)

export type GetTimeSeriesLinearRegIntercept200Response = Static<
  typeof GetTimeSeriesLinearRegIntercept200ResponseSchema
>

export const GetTimeSeriesLinearRegSlope200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['LINEARREGSLOPE - Linear Regression Slope'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
    time_period: Type.Integer({ description: 'Number of periods to average over', examples: [9] }),
  },
  {
    ref: 'GetTimeSeriesLinearRegSlope_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesLinearRegSlope200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesLinearRegSlope200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesLinearRegSlope200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({
      indicator: Type.Optional(GetTimeSeriesLinearRegSlope200ResponseMetaIndicatorSchema),
    }),
  ],
  {
    ref: 'GetTimeSeriesLinearRegSlope_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesLinearRegSlope200ResponseMeta = Static<
  typeof GetTimeSeriesLinearRegSlope200ResponseMetaSchema
>

export const GetTimeSeriesLinearRegSlope200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    linearregslope: Type.String({ description: 'linearregslope value', examples: ['-0.15469'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesLinearRegSlope_200_response_values_inner' },
)

export type GetTimeSeriesLinearRegSlope200ResponseValuesInner = Static<
  typeof GetTimeSeriesLinearRegSlope200ResponseValuesInnerSchema
>

export const GetTimeSeriesLinearRegSlope200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesLinearRegSlope200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesLinearRegSlope200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesLinearRegSlope_200_response' },
)

export type GetTimeSeriesLinearRegSlope200Response = Static<
  typeof GetTimeSeriesLinearRegSlope200ResponseSchema
>

export const GetTimeSeriesLn200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['LN - Natural Logarithm to the base of constant e'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
  },
  {
    ref: 'GetTimeSeriesLn_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesLn200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesLn200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesLn200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesLn200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesLn_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesLn200ResponseMeta = Static<typeof GetTimeSeriesLn200ResponseMetaSchema>

export const GetTimeSeriesLn200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    ln: Type.String({ description: 'Natural logarithm value', examples: ['5.30355'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesLn_200_response_values_inner' },
)

export type GetTimeSeriesLn200ResponseValuesInner = Static<
  typeof GetTimeSeriesLn200ResponseValuesInnerSchema
>

export const GetTimeSeriesLn200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesLn200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesLn200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesLn_200_response' },
)

export type GetTimeSeriesLn200Response = Static<typeof GetTimeSeriesLn200ResponseSchema>

export const GetTimeSeriesLog10200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['LOG10 - Logarithm to base 10'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
  },
  {
    ref: 'GetTimeSeriesLog10_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesLog10200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesLog10200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesLog10200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesLog10200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesLog10_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesLog10200ResponseMeta = Static<
  typeof GetTimeSeriesLog10200ResponseMetaSchema
>

export const GetTimeSeriesLog10200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    log10: Type.String({ description: 'Log10 value', examples: ['2.3033'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesLog10_200_response_values_inner' },
)

export type GetTimeSeriesLog10200ResponseValuesInner = Static<
  typeof GetTimeSeriesLog10200ResponseValuesInnerSchema
>

export const GetTimeSeriesLog10200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesLog10200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesLog10200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesLog10_200_response' },
)

export type GetTimeSeriesLog10200Response = Static<typeof GetTimeSeriesLog10200ResponseSchema>

export const GetLogo200ResponseMetaSchema = Type.Object(
  {
    symbol: Type.String({
      description: 'The ticker symbol of an instrument',
      examples: ['BTC/USD'],
    }),
    exchange: Type.Optional(
      Type.String({
        description: 'The exchange where the instrument is traded (for `crypto` only)',
        examples: ['Coinbase Pro'],
      }),
    ),
  },
  { ref: 'GetLogo_200_response_meta', description: 'Meta information about the instrument' },
)

export type GetLogo200ResponseMeta = Static<typeof GetLogo200ResponseMetaSchema>

export const GetLogo200ResponseSchema = Type.Object(
  {
    meta: GetLogo200ResponseMetaSchema,
    url: Type.Optional(
      Type.String({
        description: 'Link to download the logo (for stocks only)',
        examples: ['https://api.twelvedata.com/logo/apple.com'],
      }),
    ),
    logo_base: Type.Optional(
      Type.String({
        description: 'Link to download the base currency logo (for `forex` and `crypto` only)',
        examples: ['https://logo.twelvedata.com/crypto/btc.png'],
      }),
    ),
    logo_quote: Type.Optional(
      Type.String({
        description: 'Link to download the quote currency logo (for `forex` and `crypto` only)',
        examples: ['https://logo.twelvedata.com/crypto/usd.png'],
      }),
    ),
  },
  { ref: 'GetLogo_200_response' },
)

export type GetLogo200Response = Static<typeof GetLogo200ResponseSchema>

export const GetTimeSeriesMa200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['MA - Moving Average'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
    time_period: Type.Integer({ description: 'Number of periods to average over', examples: [9] }),
    ma_type: Type.String({ description: 'The type of moving average used', examples: ['SMA'] }),
  },
  {
    ref: 'GetTimeSeriesMa_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesMa200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesMa200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMa200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesMa200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesMa_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesMa200ResponseMeta = Static<typeof GetTimeSeriesMa200ResponseMetaSchema>

export const GetTimeSeriesMa200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    ma: Type.String({ description: 'MA value', examples: ['201.41205'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesMa_200_response_values_inner' },
)

export type GetTimeSeriesMa200ResponseValuesInner = Static<
  typeof GetTimeSeriesMa200ResponseValuesInnerSchema
>

export const GetTimeSeriesMa200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesMa200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesMa200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesMa_200_response' },
)

export type GetTimeSeriesMa200Response = Static<typeof GetTimeSeriesMa200ResponseSchema>

export const GetTimeSeriesMacd200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['MACD - Moving Average Convergence Divergence'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
    fast_period: Type.Integer({ description: 'Fast period value', examples: [12] }),
    slow_period: Type.Integer({ description: 'Slow period value', examples: [26] }),
    signal_period: Type.Integer({ description: 'Signal period value', examples: [9] }),
  },
  {
    ref: 'GetTimeSeriesMacd_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesMacd200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesMacd200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMacd200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesMacd200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesMacd_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesMacd200ResponseMeta = Static<typeof GetTimeSeriesMacd200ResponseMetaSchema>

export const GetTimeSeriesMacd200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    macd: Type.String({ description: 'MACD value', examples: ['-0.3998'] }),
    macd_signal: Type.String({ description: 'MACD signal line value', examples: ['-0.25279'] }),
    macd_hist: Type.String({ description: 'MACD histogram value', examples: ['-0.147'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesMacd_200_response_values_inner' },
)

export type GetTimeSeriesMacd200ResponseValuesInner = Static<
  typeof GetTimeSeriesMacd200ResponseValuesInnerSchema
>

export const GetTimeSeriesMacd200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesMacd200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesMacd200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesMacd_200_response' },
)

export type GetTimeSeriesMacd200Response = Static<typeof GetTimeSeriesMacd200ResponseSchema>

export const GetTimeSeriesMacdSlope200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['MACD_SLOPE - Moving Average Convergence Divergence Regression Slope'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
    fast_period: Type.Integer({
      description: 'The shorter time period for calculation',
      examples: [12],
    }),
    slow_period: Type.Integer({
      description: 'The longer time period for calculation',
      examples: [26],
    }),
    signal_period: Type.Integer({
      description: 'The time period used for generating the signal line',
      examples: [9],
    }),
    time_period: Type.Integer({
      description: 'The time period used for calculation in the indicator',
      examples: [9],
    }),
  },
  {
    ref: 'GetTimeSeriesMacdSlope_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesMacdSlope200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesMacdSlope200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMacdSlope200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesMacdSlope200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesMacdSlope_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesMacdSlope200ResponseMeta = Static<
  typeof GetTimeSeriesMacdSlope200ResponseMetaSchema
>

export const GetTimeSeriesMacdSlope200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    macd_slope: Type.String({ description: 'MACD slope value', examples: ['0.13358'] }),
    macd_signal_slope: Type.String({
      description: 'MACD signal slope value',
      examples: ['0.05345'],
    }),
    macd_hist_slope: Type.String({
      description: 'MACD histogram slope value',
      examples: ['0.08013'],
    }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesMacdSlope_200_response_values_inner' },
)

export type GetTimeSeriesMacdSlope200ResponseValuesInner = Static<
  typeof GetTimeSeriesMacdSlope200ResponseValuesInnerSchema
>

export const GetTimeSeriesMacdSlope200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesMacdSlope200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesMacdSlope200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesMacdSlope_200_response' },
)

export type GetTimeSeriesMacdSlope200Response = Static<
  typeof GetTimeSeriesMacdSlope200ResponseSchema
>

export const GetTimeSeriesMacdExt200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['MACDEXT - Moving Average Convergence Divergence Extended'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
    fast_period: Type.Integer({
      description: 'The shorter time period for calculation',
      examples: [12],
    }),
    fast_ma_type: Type.String({
      description: 'The type of fast moving average used in the calculation',
      examples: ['SMA'],
    }),
    slow_period: Type.Integer({
      description: 'The longer time period for calculation',
      examples: [26],
    }),
    slow_ma_type: Type.String({
      description: 'The type of slow moving average used in the calculation',
      examples: ['SMA'],
    }),
    signal_period: Type.Integer({
      description: 'The time period used for generating the signal line',
      examples: [9],
    }),
    signal_ma_type: Type.String({
      description: 'The type of moving average used for generating the signal line',
      examples: ['SMA'],
    }),
  },
  {
    ref: 'GetTimeSeriesMacdExt_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesMacdExt200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesMacdExt200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMacdExt200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesMacdExt200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesMacdExt_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesMacdExt200ResponseMeta = Static<
  typeof GetTimeSeriesMacdExt200ResponseMetaSchema
>

export const GetTimeSeriesMacdExt200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    macd: Type.String({ description: 'MACD value', examples: ['-0.54508'] }),
    macd_signal: Type.String({ description: 'MACD signal line value', examples: ['-0.25615'] }),
    macd_hist: Type.String({ description: 'MACD histogram value', examples: ['-0.28894'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesMacdExt_200_response_values_inner' },
)

export type GetTimeSeriesMacdExt200ResponseValuesInner = Static<
  typeof GetTimeSeriesMacdExt200ResponseValuesInnerSchema
>

export const GetTimeSeriesMacdExt200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesMacdExt200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesMacdExt200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesMacdExt_200_response' },
)

export type GetTimeSeriesMacdExt200Response = Static<typeof GetTimeSeriesMacdExt200ResponseSchema>

export const GetTimeSeriesMama200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['MAMA - MESA Adaptive Moving Average'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
    fast_limit: Type.Number({
      description: 'The limit for the fast moving average',
      examples: [0.5],
    }),
    slow_limit: Type.Number({
      description: 'The limit for the slow moving average',
      examples: [0.05],
    }),
  },
  {
    ref: 'GetTimeSeriesMama_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesMama200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesMama200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMama200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesMama200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesMama_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesMama200ResponseMeta = Static<typeof GetTimeSeriesMama200ResponseMetaSchema>

export const GetTimeSeriesMama200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    mama: Type.String({ description: 'MAMA value', examples: ['201.38887'] }),
    fama: Type.String({ description: 'FAMA value', examples: ['202.05517'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesMama_200_response_values_inner' },
)

export type GetTimeSeriesMama200ResponseValuesInner = Static<
  typeof GetTimeSeriesMama200ResponseValuesInnerSchema
>

export const GetTimeSeriesMama200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesMama200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesMama200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesMama_200_response' },
)

export type GetTimeSeriesMama200Response = Static<typeof GetTimeSeriesMama200ResponseSchema>

export const GetMarketCap200ResponseMetaSchema = Type.Object(
  {
    symbol: Type.String({ description: 'Ticker of the company', examples: ['AAPL'] }),
    name: Type.String({ description: 'Name of the company', examples: ['Apple Inc'] }),
    currency: Type.String({
      description: 'Currency in which instrument is traded by ISO 4217 standard',
      examples: ['USD'],
    }),
    exchange: Type.String({
      description: 'Exchange name where the company is listed',
      examples: ['NASDAQ'],
    }),
    mic_code: Type.String({
      description: 'Market Identifier Code (MIC) under ISO 10383 standard',
      examples: ['XNAS'],
    }),
    exchange_timezone: Type.String({
      description: 'Exchange timezone',
      examples: ['America/New_York'],
    }),
  },
  { ref: 'GetMarketCap_200_response_meta', description: 'Meta information about the company' },
)

export type GetMarketCap200ResponseMeta = Static<typeof GetMarketCap200ResponseMetaSchema>

export const GetMarketCap200ResponseMarketCapInnerSchema = Type.Object(
  {
    date: Type.String({ description: 'Market capitalization date', examples: ['2025-07-14'] }),
    value: Type.Integer({ description: 'Market capitalization value', examples: [3115906555944] }),
  },
  { ref: 'GetMarketCap_200_response_market_cap_inner' },
)

export type GetMarketCap200ResponseMarketCapInner = Static<
  typeof GetMarketCap200ResponseMarketCapInnerSchema
>

export const GetMarketCap200ResponseSchema = Type.Object(
  {
    meta: GetMarketCap200ResponseMetaSchema,
    market_cap: Type.Array(GetMarketCap200ResponseMarketCapInnerSchema, {
      description: 'Market capitalization values',
      examples: [
        [
          { date: '2025-07-14', value: 3115906555944 },
          { date: '2025-07-11', value: 3153843487457 },
          { date: '2025-07-10', value: 3172513237217 },
        ],
      ],
    }),
  },
  { ref: 'GetMarketCap_200_response' },
)

export type GetMarketCap200Response = Static<typeof GetMarketCap200ResponseSchema>

export const GetTimeSeriesMax200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['MAX - Highest value over period'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
    time_period: Type.Integer({ description: 'Number of periods to average over', examples: [9] }),
  },
  {
    ref: 'GetTimeSeriesMax_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesMax200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesMax200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMax200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesMax200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesMax_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesMax200ResponseMeta = Static<typeof GetTimeSeriesMax200ResponseMetaSchema>

export const GetTimeSeriesMax200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    max: Type.String({ description: 'Max value', examples: ['202.05'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesMax_200_response_values_inner' },
)

export type GetTimeSeriesMax200ResponseValuesInner = Static<
  typeof GetTimeSeriesMax200ResponseValuesInnerSchema
>

export const GetTimeSeriesMax200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesMax200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesMax200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesMax_200_response' },
)

export type GetTimeSeriesMax200Response = Static<typeof GetTimeSeriesMax200ResponseSchema>

export const GetTimeSeriesMaxIndex200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['MAXINDEX - Index of highest value over period'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
    time_period: Type.Integer({ description: 'Number of periods to average over', examples: [9] }),
  },
  {
    ref: 'GetTimeSeriesMaxIndex_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesMaxIndex200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesMaxIndex200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMaxIndex200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesMaxIndex200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesMaxIndex_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesMaxIndex200ResponseMeta = Static<
  typeof GetTimeSeriesMaxIndex200ResponseMetaSchema
>

export const GetTimeSeriesMaxIndex200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    maxidx: Type.String({ description: 'maxidx value', examples: ['491'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesMaxIndex_200_response_values_inner' },
)

export type GetTimeSeriesMaxIndex200ResponseValuesInner = Static<
  typeof GetTimeSeriesMaxIndex200ResponseValuesInnerSchema
>

export const GetTimeSeriesMaxIndex200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesMaxIndex200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesMaxIndex200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesMaxIndex_200_response' },
)

export type GetTimeSeriesMaxIndex200Response = Static<typeof GetTimeSeriesMaxIndex200ResponseSchema>

export const GetTimeSeriesMcGinleyDynamic200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['MCGINLEY_DYNAMIC - McGinley Dynamic'],
    }),
    time_period: Type.Integer({ description: 'Number of periods to average over', examples: [14] }),
  },
  {
    ref: 'GetTimeSeriesMcGinleyDynamic_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesMcGinleyDynamic200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesMcGinleyDynamic200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMcGinleyDynamic200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({
      indicator: Type.Optional(GetTimeSeriesMcGinleyDynamic200ResponseMetaIndicatorSchema),
    }),
  ],
  {
    ref: 'GetTimeSeriesMcGinleyDynamic_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesMcGinleyDynamic200ResponseMeta = Static<
  typeof GetTimeSeriesMcGinleyDynamic200ResponseMetaSchema
>

export const GetTimeSeriesMcGinleyDynamic200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    mcginley_dynamic: Type.String({
      description: 'McGinley Dynamic value',
      examples: ['201.93983'],
    }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesMcGinleyDynamic_200_response_values_inner' },
)

export type GetTimeSeriesMcGinleyDynamic200ResponseValuesInner = Static<
  typeof GetTimeSeriesMcGinleyDynamic200ResponseValuesInnerSchema
>

export const GetTimeSeriesMcGinleyDynamic200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesMcGinleyDynamic200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesMcGinleyDynamic200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesMcGinleyDynamic_200_response' },
)

export type GetTimeSeriesMcGinleyDynamic200Response = Static<
  typeof GetTimeSeriesMcGinleyDynamic200ResponseSchema
>

export const GetTimeSeriesMedPrice200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['MEDPRICE - Median Price'],
    }),
  },
  {
    ref: 'GetTimeSeriesMedPrice_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesMedPrice200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesMedPrice200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMedPrice200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesMedPrice200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesMedPrice_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesMedPrice200ResponseMeta = Static<
  typeof GetTimeSeriesMedPrice200ResponseMetaSchema
>

export const GetTimeSeriesMedPrice200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    medprice: Type.String({ description: 'Medprice value', examples: ['201.05399'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesMedPrice_200_response_values_inner' },
)

export type GetTimeSeriesMedPrice200ResponseValuesInner = Static<
  typeof GetTimeSeriesMedPrice200ResponseValuesInnerSchema
>

export const GetTimeSeriesMedPrice200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesMedPrice200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesMedPrice200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesMedPrice_200_response' },
)

export type GetTimeSeriesMedPrice200Response = Static<typeof GetTimeSeriesMedPrice200ResponseSchema>

export const GetTimeSeriesMfi200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['MFI - Money Flow Index'],
    }),
    time_period: Type.Integer({ description: 'Number of periods to average over', examples: [14] }),
  },
  {
    ref: 'GetTimeSeriesMfi_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesMfi200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesMfi200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMfi200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesMfi200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesMfi_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesMfi200ResponseMeta = Static<typeof GetTimeSeriesMfi200ResponseMetaSchema>

export const GetTimeSeriesMfi200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    mfi: Type.String({ description: 'MFI value', examples: ['22.68525'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesMfi_200_response_values_inner' },
)

export type GetTimeSeriesMfi200ResponseValuesInner = Static<
  typeof GetTimeSeriesMfi200ResponseValuesInnerSchema
>

export const GetTimeSeriesMfi200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesMfi200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesMfi200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesMfi_200_response' },
)

export type GetTimeSeriesMfi200Response = Static<typeof GetTimeSeriesMfi200ResponseSchema>

export const GetTimeSeriesMidPoint200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['MIDPOINT - MidPoint over period'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
    time_period: Type.Integer({ description: 'Number of periods to average over', examples: [9] }),
  },
  {
    ref: 'GetTimeSeriesMidPoint_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesMidPoint200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesMidPoint200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMidPoint200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesMidPoint200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesMidPoint_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesMidPoint200ResponseMeta = Static<
  typeof GetTimeSeriesMidPoint200ResponseMetaSchema
>

export const GetTimeSeriesMidPoint200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    midpoint: Type.String({ description: 'Midpoint value', examples: ['201.4925'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesMidPoint_200_response_values_inner' },
)

export type GetTimeSeriesMidPoint200ResponseValuesInner = Static<
  typeof GetTimeSeriesMidPoint200ResponseValuesInnerSchema
>

export const GetTimeSeriesMidPoint200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesMidPoint200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesMidPoint200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesMidPoint_200_response' },
)

export type GetTimeSeriesMidPoint200Response = Static<typeof GetTimeSeriesMidPoint200ResponseSchema>

export const GetTimeSeriesMidPrice200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['MIDPRICE - Midpoint Price over period'],
    }),
    time_period: Type.Integer({
      description: 'The time period used for calculation in the indicator',
      examples: [9],
    }),
  },
  {
    ref: 'GetTimeSeriesMidPrice_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesMidPrice200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesMidPrice200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMidPrice200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesMidPrice200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesMidPrice_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesMidPrice200ResponseMeta = Static<
  typeof GetTimeSeriesMidPrice200ResponseMetaSchema
>

export const GetTimeSeriesMidPrice200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    midprice: Type.String({ description: 'Midprice value', examples: ['201.535'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesMidPrice_200_response_values_inner' },
)

export type GetTimeSeriesMidPrice200ResponseValuesInner = Static<
  typeof GetTimeSeriesMidPrice200ResponseValuesInnerSchema
>

export const GetTimeSeriesMidPrice200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesMidPrice200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesMidPrice200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesMidPrice_200_response' },
)

export type GetTimeSeriesMidPrice200Response = Static<typeof GetTimeSeriesMidPrice200ResponseSchema>

export const GetTimeSeriesMin200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['MIN - Lowest value over period'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
    time_period: Type.Integer({ description: 'Number of periods to average over', examples: [9] }),
  },
  {
    ref: 'GetTimeSeriesMin_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesMin200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesMin200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMin200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesMin200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesMin_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesMin200ResponseMeta = Static<typeof GetTimeSeriesMin200ResponseMetaSchema>

export const GetTimeSeriesMin200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    min: Type.String({ description: 'Min value', examples: ['200.935'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesMin_200_response_values_inner' },
)

export type GetTimeSeriesMin200ResponseValuesInner = Static<
  typeof GetTimeSeriesMin200ResponseValuesInnerSchema
>

export const GetTimeSeriesMin200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesMin200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesMin200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesMin_200_response' },
)

export type GetTimeSeriesMin200Response = Static<typeof GetTimeSeriesMin200ResponseSchema>

export const GetTimeSeriesMinIndex200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['MININDEX - Index of lowest value over period'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
    time_period: Type.Integer({ description: 'Number of periods to average over', examples: [9] }),
  },
  {
    ref: 'GetTimeSeriesMinIndex_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesMinIndex200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesMinIndex200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMinIndex200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesMinIndex200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesMinIndex_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesMinIndex200ResponseMeta = Static<
  typeof GetTimeSeriesMinIndex200ResponseMetaSchema
>

export const GetTimeSeriesMinIndex200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    minidx: Type.String({ description: 'Index of lowest value over period', examples: ['498'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesMinIndex_200_response_values_inner' },
)

export type GetTimeSeriesMinIndex200ResponseValuesInner = Static<
  typeof GetTimeSeriesMinIndex200ResponseValuesInnerSchema
>

export const GetTimeSeriesMinIndex200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesMinIndex200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesMinIndex200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesMinIndex_200_response' },
)

export type GetTimeSeriesMinIndex200Response = Static<typeof GetTimeSeriesMinIndex200ResponseSchema>

export const GetTimeSeriesMinMax200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['MINMAX - Lowest and highest values over period'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
    time_period: Type.Integer({ description: 'Number of periods to average over', examples: [9] }),
  },
  {
    ref: 'GetTimeSeriesMinMax_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesMinMax200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesMinMax200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMinMax200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesMinMax200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesMinMax_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesMinMax200ResponseMeta = Static<
  typeof GetTimeSeriesMinMax200ResponseMetaSchema
>

export const GetTimeSeriesMinMax200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    min: Type.String({ description: 'Min value', examples: ['200.935'] }),
    max: Type.String({ description: 'Max value', examples: ['202.05'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesMinMax_200_response_values_inner' },
)

export type GetTimeSeriesMinMax200ResponseValuesInner = Static<
  typeof GetTimeSeriesMinMax200ResponseValuesInnerSchema
>

export const GetTimeSeriesMinMax200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesMinMax200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesMinMax200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesMinMax_200_response' },
)

export type GetTimeSeriesMinMax200Response = Static<typeof GetTimeSeriesMinMax200ResponseSchema>

export const GetTimeSeriesMinMaxIndex200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['MINMAXINDEX - Indexes of lowest and highest values over period'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
    time_period: Type.Integer({ description: 'Number of periods to average over', examples: [9] }),
  },
  {
    ref: 'GetTimeSeriesMinMaxIndex_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesMinMaxIndex200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesMinMaxIndex200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMinMaxIndex200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({
      indicator: Type.Optional(GetTimeSeriesMinMaxIndex200ResponseMetaIndicatorSchema),
    }),
  ],
  {
    ref: 'GetTimeSeriesMinMaxIndex_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesMinMaxIndex200ResponseMeta = Static<
  typeof GetTimeSeriesMinMaxIndex200ResponseMetaSchema
>

export const GetTimeSeriesMinMaxIndex200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    minidx: Type.String({
      description: 'Index of the lowest value over the specified period',
      examples: ['498'],
    }),
    maxidx: Type.String({
      description: 'Index of the highest value over the specified period',
      examples: ['491'],
    }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesMinMaxIndex_200_response_values_inner' },
)

export type GetTimeSeriesMinMaxIndex200ResponseValuesInner = Static<
  typeof GetTimeSeriesMinMaxIndex200ResponseValuesInnerSchema
>

export const GetTimeSeriesMinMaxIndex200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesMinMaxIndex200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesMinMaxIndex200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesMinMaxIndex_200_response' },
)

export type GetTimeSeriesMinMaxIndex200Response = Static<
  typeof GetTimeSeriesMinMaxIndex200ResponseSchema
>

export const GetTimeSeriesMinusDI200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['MINUS_DI - Minus Directional Indicator'],
    }),
    time_period: Type.Integer({ description: 'Number of periods to average over', examples: [9] }),
  },
  {
    ref: 'GetTimeSeriesMinusDI_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesMinusDI200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesMinusDI200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMinusDI200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesMinusDI200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesMinusDI_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesMinusDI200ResponseMeta = Static<
  typeof GetTimeSeriesMinusDI200ResponseMetaSchema
>

export const GetTimeSeriesMinusDI200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    minus_di: Type.String({ description: 'Minus_di value', examples: ['46.60579'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesMinusDI_200_response_values_inner' },
)

export type GetTimeSeriesMinusDI200ResponseValuesInner = Static<
  typeof GetTimeSeriesMinusDI200ResponseValuesInnerSchema
>

export const GetTimeSeriesMinusDI200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesMinusDI200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesMinusDI200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesMinusDI_200_response' },
)

export type GetTimeSeriesMinusDI200Response = Static<typeof GetTimeSeriesMinusDI200ResponseSchema>

export const GetTimeSeriesMinusDM200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['MINUS_DM - Minus Directional Movement'],
    }),
    time_period: Type.Integer({
      description: 'The time period used for calculation in the indicator',
      examples: [9],
    }),
  },
  {
    ref: 'GetTimeSeriesMinusDM_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesMinusDM200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesMinusDM200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMinusDM200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesMinusDM200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesMinusDM_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesMinusDM200ResponseMeta = Static<
  typeof GetTimeSeriesMinusDM200ResponseMetaSchema
>

export const GetTimeSeriesMinusDM200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    minus_dm: Type.String({
      description: 'Minus Directional Movement value',
      examples: ['0.96291'],
    }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesMinusDM_200_response_values_inner' },
)

export type GetTimeSeriesMinusDM200ResponseValuesInner = Static<
  typeof GetTimeSeriesMinusDM200ResponseValuesInnerSchema
>

export const GetTimeSeriesMinusDM200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesMinusDM200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesMinusDM200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesMinusDM_200_response' },
)

export type GetTimeSeriesMinusDM200Response = Static<typeof GetTimeSeriesMinusDM200ResponseSchema>

export const GetTimeSeriesMom200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['MOM - Momentum'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
    time_period: Type.Integer({
      description: 'The time period used for calculation in the indicator',
      examples: [9],
    }),
  },
  {
    ref: 'GetTimeSeriesMom_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesMom200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesMom200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMom200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesMom200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesMom_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesMom200ResponseMeta = Static<typeof GetTimeSeriesMom200ResponseMetaSchema>

export const GetTimeSeriesMom200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    mom: Type.String({ description: 'Mom value', examples: ['-1.14'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesMom_200_response_values_inner' },
)

export type GetTimeSeriesMom200ResponseValuesInner = Static<
  typeof GetTimeSeriesMom200ResponseValuesInnerSchema
>

export const GetTimeSeriesMom200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesMom200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesMom200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesMom_200_response' },
)

export type GetTimeSeriesMom200Response = Static<typeof GetTimeSeriesMom200ResponseSchema>

export const GetMoneyMarketFundsList200ResponseSchema = Type.Object(
  {
    data: Type.Array(MoneyMarketFundsListResponseListItemSchema, {
      description: 'List of money market funds',
    }),
    count: Type.Integer({ description: 'Total number of matching funds', examples: [168] }),
    page: Type.Integer({ description: 'Current page number', examples: [1] }),
    page_size: Type.Integer({ description: 'Number of records per page', examples: [100] }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetMoneyMarketFundsList_200_response' },
)

export type GetMoneyMarketFundsList200Response = Static<
  typeof GetMoneyMarketFundsList200ResponseSchema
>

export const GetMoneyMarketFundsWorld200ResponseSchema = Type.Object(
  {
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
    money_market_fund: MoneyMarketFundsWorldResponseItemSchema,
  },
  { ref: 'GetMoneyMarketFundsWorld_200_response' },
)

export type GetMoneyMarketFundsWorld200Response = Static<
  typeof GetMoneyMarketFundsWorld200ResponseSchema
>

export const GetTimeSeriesMult200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['MULT - Arithmetic Multiply'],
    }),
    series_type_1: Type.String({
      description: 'Specifies the first price data type',
      examples: ['open'],
    }),
    series_type_2: Type.String({
      description: 'Specifies the second price data type',
      examples: ['close'],
    }),
  },
  {
    ref: 'GetTimeSeriesMult_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesMult200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesMult200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMult200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesMult200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesMult_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesMult200ResponseMeta = Static<typeof GetTimeSeriesMult200ResponseMetaSchema>

export const GetTimeSeriesMult200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    mult: Type.String({ description: 'Mult value', examples: ['40422.66609'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesMult_200_response_values_inner' },
)

export type GetTimeSeriesMult200ResponseValuesInner = Static<
  typeof GetTimeSeriesMult200ResponseValuesInnerSchema
>

export const GetTimeSeriesMult200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesMult200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesMult200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesMult_200_response' },
)

export type GetTimeSeriesMult200Response = Static<typeof GetTimeSeriesMult200ResponseSchema>

export const GetMutualFundsFamily200ResponseSchema = Type.Object(
  {
    result: Type.Record(Type.String(), Type.Array(Type.String()), {
      description: 'List of fund families by country',
      examples: [
        {
          India: ['Aberdeen Standard Fund Managers Limited', 'Aditya Birla Sun Life AMC Ltd'],
          'United States': ['Aegon Asset Management UK PLC', 'Ampega Investment GmbH', 'Aviva SpA'],
        },
      ],
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetMutualFundsFamily_200_response' },
)

export type GetMutualFundsFamily200Response = Static<typeof GetMutualFundsFamily200ResponseSchema>

export const GetMutualFundsList200ResponseResultSchema = Type.Object(
  {
    count: Type.Integer({ description: 'Total number of matching funds', examples: [1000] }),
    list: Type.Array(MutualFundsListResponseListItemSchema, {
      description: 'List of mutual funds',
    }),
  },
  { ref: 'GetMutualFundsList_200_response_result', description: 'Response result' },
)

export type GetMutualFundsList200ResponseResult = Static<
  typeof GetMutualFundsList200ResponseResultSchema
>

export const GetMutualFundsList200ResponseSchema = Type.Object(
  {
    result: Type.Optional(GetMutualFundsList200ResponseResultSchema),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetMutualFundsList_200_response' },
)

export type GetMutualFundsList200Response = Static<typeof GetMutualFundsList200ResponseSchema>

export const GetMutualFundsType200ResponseSchema = Type.Object(
  {
    result: Type.Record(Type.String(), Type.Array(Type.String()), {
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
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetMutualFundsType_200_response' },
)

export type GetMutualFundsType200Response = Static<typeof GetMutualFundsType200ResponseSchema>

export const GetMutualFundsWorld200ResponseMutualFundSummarySchema = Type.Object(
  {
    symbol: Type.Optional(
      Type.String({
        description: 'All available fund types segmented by country',
        examples: ['0P0001LCQ3'],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Fund name', examples: ['JNL Small Cap Index Fund (I)'] }),
    ),
    fund_family: Type.Optional(
      Type.String({
        description: 'Investment company that manages the fund',
        examples: ['Jackson National'],
      }),
    ),
    fund_type: Type.Optional(
      Type.String({ description: 'Type of the fund', examples: ['Small Blend'] }),
    ),
    currency: Type.Optional(
      Type.String({ description: 'Currency of fund price', examples: ['USD'] }),
    ),
    share_class_inception_date: Type.Optional(
      Type.String({
        description:
          'The date from which the fund started operations and the returns are calculated',
        examples: ['2021-04-26'],
      }),
    ),
    ytd_return: Type.Optional(
      Type.Number({
        description:
          'Percentage of profit of the fund since the first trading day of the current calendar year',
        examples: [-0.02986],
      }),
    ),
    expense_ratio_net: Type.Optional(
      Type.Number({
        description:
          "Percentage of mutual fund assets steered toward a fund's operating expenses and fund management fees",
        examples: [0.001],
      }),
    ),
    yield: Type.Optional(
      Type.Number({
        description:
          "Income returned to its investors through interest and dividends generated by the fund's investments",
        examples: [0],
      }),
    ),
    nav: Type.Optional(
      Type.Number({
        description: 'Net Asset Value: fund value minus liabilities',
        examples: [10.09],
      }),
    ),
    min_investment: Type.Optional(
      Type.Integer({ description: 'Investment minimum', examples: [0] }),
    ),
    turnover_rate: Type.Optional(
      Type.Number({
        description:
          'Percentage rate at which mutual fund replaces its holdings on investment every year',
        examples: [0.32],
      }),
    ),
    net_assets: Type.Optional(
      Type.Integer({
        description: 'Total assets of a fund minus its total liabilities',
        examples: [2400762112],
      }),
    ),
    overview: Type.Optional(
      Type.String({
        description: 'Description of the fund',
        examples: ['The fund invests, normally, at least 80% of its assets in the stocks...'],
      }),
    ),
    people: Type.Optional(
      Type.Array(GetMutualFundsWorld200ResponseMutualFundSummaryPeopleInnerSchema, {
        description: 'Information about the fund’s managers',
      }),
    ),
  },
  {
    ref: 'GetMutualFundsWorld_200_response_mutual_fund_summary',
    description: 'A brief summary of a mutual fund',
  },
)

export type GetMutualFundsWorld200ResponseMutualFundSummary = Static<
  typeof GetMutualFundsWorld200ResponseMutualFundSummarySchema
>

export const GetMutualFundsWorld200ResponseMutualFundPerformanceSchema = Type.Object(
  {
    trailing_returns: Type.Optional(
      Type.Array(GetMutualFundsWorld200ResponseMutualFundPerformanceTrailingReturnsInnerSchema, {
        description: 'Trailing returns of the fund',
      }),
    ),
    annual_total_returns: Type.Optional(
      Type.Array(GetMutualFundsWorld200ResponseMutualFundPerformanceAnnualTotalReturnsInnerSchema, {
        description: 'Annual total returns of the fund',
      }),
    ),
    quarterly_total_returns: Type.Optional(
      Type.Array(
        GetMutualFundsWorld200ResponseMutualFundPerformanceQuarterlyTotalReturnsInnerSchema,
        { description: 'Quarterly total returns of the fund' },
      ),
    ),
    load_adjusted_return: Type.Optional(
      Type.Array(GetMutualFundsWorld200ResponseMutualFundPerformanceLoadAdjustedReturnInnerSchema, {
        description: 'Load adjusted return of the fund',
      }),
    ),
  },
  {
    ref: 'GetMutualFundsWorld_200_response_mutual_fund_performance',
    description: 'Detailed performance of a mutual fund',
  },
)

export type GetMutualFundsWorld200ResponseMutualFundPerformance = Static<
  typeof GetMutualFundsWorld200ResponseMutualFundPerformanceSchema
>

export const GetMutualFundsWorld200ResponseMutualFundRiskSchema = Type.Object(
  {
    volatility_measures: Type.Optional(
      Type.Array(GetMutualFundsWorld200ResponseMutualFundRiskVolatilityMeasuresInnerSchema, {
        description: 'Volatility statistics of the fund',
      }),
    ),
    valuation_metrics: Type.Optional(
      GetMutualFundsWorld200ResponseMutualFundRiskValuationMetricsSchema,
    ),
  },
  {
    ref: 'GetMutualFundsWorld_200_response_mutual_fund_risk',
    description: 'Risk metrics of a mutual fund',
  },
)

export type GetMutualFundsWorld200ResponseMutualFundRisk = Static<
  typeof GetMutualFundsWorld200ResponseMutualFundRiskSchema
>

export const GetMutualFundsWorld200ResponseMutualFundRatingsSchema = Type.Object(
  {
    performance_rating: Type.Optional(
      Type.Integer({ description: 'Performance rating from 0 to 5', examples: [2] }),
    ),
    risk_rating: Type.Optional(
      Type.Integer({ description: 'Risk rating from 0 to 5', examples: [4] }),
    ),
    return_rating: Type.Optional(
      Type.Integer({ description: 'Return rating from 0 to 5', examples: [0] }),
    ),
  },
  {
    ref: 'GetMutualFundsWorld_200_response_mutual_fund_ratings',
    description: 'Ratings of a mutual fund',
  },
)

export type GetMutualFundsWorld200ResponseMutualFundRatings = Static<
  typeof GetMutualFundsWorld200ResponseMutualFundRatingsSchema
>

export const GetMutualFundsWorld200ResponseMutualFundCompositionSchema = Type.Object(
  {
    major_market_sectors: Type.Optional(
      Type.Array(GetMutualFundsWorld200ResponseMutualFundCompositionMajorMarketSectorsInnerSchema, {
        description:
          'Breakdown of the fund’s portfolio by major industry sectors and their respective weights',
      }),
    ),
    asset_allocation: Type.Optional(
      GetMutualFundsWorld200ResponseMutualFundCompositionAssetAllocationSchema,
    ),
    top_holdings: Type.Optional(
      Type.Array(GetMutualFundsWorld200ResponseMutualFundCompositionTopHoldingsInnerSchema, {
        description:
          'Top holdings of the fund with their respective weights in the overall portfolio composition',
      }),
    ),
    bond_breakdown: Type.Optional(
      GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownSchema,
    ),
  },
  {
    ref: 'GetMutualFundsWorld_200_response_mutual_fund_composition',
    description: 'Composition of a mutual fund',
  },
)

export type GetMutualFundsWorld200ResponseMutualFundComposition = Static<
  typeof GetMutualFundsWorld200ResponseMutualFundCompositionSchema
>

export const GetMutualFundsWorld200ResponseMutualFundPurchaseInfoSchema = Type.Object(
  {
    expenses: Type.Optional(GetMutualFundsWorld200ResponseMutualFundPurchaseInfoExpensesSchema),
    minimums: Type.Optional(GetMutualFundsWorld200ResponseMutualFundPurchaseInfoMinimumsSchema),
    pricing: Type.Optional(GetMutualFundsWorld200ResponseMutualFundPurchaseInfoPricingSchema),
    brokerages: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of brokerages where mutual fund can be purchased',
        examples: [[]],
      }),
    ),
  },
  {
    ref: 'GetMutualFundsWorld_200_response_mutual_fund_purchase_info',
    description: 'Purchase information of a mutual fund',
  },
)

export type GetMutualFundsWorld200ResponseMutualFundPurchaseInfo = Static<
  typeof GetMutualFundsWorld200ResponseMutualFundPurchaseInfoSchema
>

export const GetMutualFundsWorld200ResponseMutualFundSustainabilitySchema = Type.Object(
  {
    score: Type.Optional(
      Type.Integer({
        description:
          'Sustainability score: asset-weighted average of normalized company-level ESG Scores for the covered holdings in the portfolio from `0` to `100`',
        examples: [22],
      }),
    ),
    corporate_esg_pillars: Type.Optional(
      GetMutualFundsWorld200ResponseMutualFundSustainabilityCorporateEsgPillarsSchema,
    ),
    sustainable_investment: Type.Optional(
      Type.Boolean({
        description:
          'Indication that the fund discloses in their prospectus that they employ socially responsible or ESG principles in their investment selection processes',
        examples: [false],
      }),
    ),
    corporate_aum: Type.Optional(
      Type.Number({
        description: 'Percentage of AUM used to calculate sustainability score',
        examples: [0.99486],
      }),
    ),
  },
  {
    ref: 'GetMutualFundsWorld_200_response_mutual_fund_sustainability',
    description: 'Sustainability information of a mutual fund',
  },
)

export type GetMutualFundsWorld200ResponseMutualFundSustainability = Static<
  typeof GetMutualFundsWorld200ResponseMutualFundSustainabilitySchema
>

export const GetMutualFundsWorld200ResponseMutualFundSchema = Type.Object(
  {
    summary: Type.Optional(GetMutualFundsWorld200ResponseMutualFundSummarySchema),
    performance: Type.Optional(GetMutualFundsWorld200ResponseMutualFundPerformanceSchema),
    risk: Type.Optional(GetMutualFundsWorld200ResponseMutualFundRiskSchema),
    ratings: Type.Optional(GetMutualFundsWorld200ResponseMutualFundRatingsSchema),
    composition: Type.Optional(GetMutualFundsWorld200ResponseMutualFundCompositionSchema),
    purchase_info: Type.Optional(GetMutualFundsWorld200ResponseMutualFundPurchaseInfoSchema),
    sustainability: Type.Optional(GetMutualFundsWorld200ResponseMutualFundSustainabilitySchema),
  },
  { ref: 'GetMutualFundsWorld_200_response_mutual_fund', description: 'Mutual fund information' },
)

export type GetMutualFundsWorld200ResponseMutualFund = Static<
  typeof GetMutualFundsWorld200ResponseMutualFundSchema
>

export const GetMutualFundsWorld200ResponseSchema = Type.Object(
  {
    mutual_fund: GetMutualFundsWorld200ResponseMutualFundSchema,
    status: Type.String({ description: 'Status of the response', examples: ['ok'] }),
  },
  { ref: 'GetMutualFundsWorld_200_response' },
)

export type GetMutualFundsWorld200Response = Static<typeof GetMutualFundsWorld200ResponseSchema>

export const GetMutualFundsWorldComposition200ResponseMutualFundSchema = Type.Object(
  { composition: Type.Optional(ResponseMutualFundWorldCompositionSchema) },
  {
    ref: 'GetMutualFundsWorldComposition_200_response_mutual_fund',
    description: 'Mutual fund information',
  },
)

export type GetMutualFundsWorldComposition200ResponseMutualFund = Static<
  typeof GetMutualFundsWorldComposition200ResponseMutualFundSchema
>

export const GetMutualFundsWorldComposition200ResponseSchema = Type.Object(
  {
    mutual_fund: GetMutualFundsWorldComposition200ResponseMutualFundSchema,
    status: Type.String({ description: 'Status of the response', examples: ['ok'] }),
  },
  { ref: 'GetMutualFundsWorldComposition_200_response' },
)

export type GetMutualFundsWorldComposition200Response = Static<
  typeof GetMutualFundsWorldComposition200ResponseSchema
>

export const GetMutualFundsWorldPerformance200ResponseMutualFundSchema = Type.Object(
  { performance: Type.Optional(ResponseMutualFundWorldPerformanceSchema) },
  {
    ref: 'GetMutualFundsWorldPerformance_200_response_mutual_fund',
    description: 'Mutual fund information',
  },
)

export type GetMutualFundsWorldPerformance200ResponseMutualFund = Static<
  typeof GetMutualFundsWorldPerformance200ResponseMutualFundSchema
>

export const GetMutualFundsWorldPerformance200ResponseSchema = Type.Object(
  {
    mutual_fund: GetMutualFundsWorldPerformance200ResponseMutualFundSchema,
    status: Type.String({ description: 'Status of the response', examples: ['ok'] }),
  },
  { ref: 'GetMutualFundsWorldPerformance_200_response' },
)

export type GetMutualFundsWorldPerformance200Response = Static<
  typeof GetMutualFundsWorldPerformance200ResponseSchema
>

export const GetMutualFundsWorldPurchaseInfo200ResponseMutualFundSchema = Type.Object(
  { purchase_info: Type.Optional(ResponseMutualFundWorldPurchaseInfoSchema) },
  {
    ref: 'GetMutualFundsWorldPurchaseInfo_200_response_mutual_fund',
    description: 'Mutual fund information',
  },
)

export type GetMutualFundsWorldPurchaseInfo200ResponseMutualFund = Static<
  typeof GetMutualFundsWorldPurchaseInfo200ResponseMutualFundSchema
>

export const GetMutualFundsWorldPurchaseInfo200ResponseSchema = Type.Object(
  {
    mutual_fund: GetMutualFundsWorldPurchaseInfo200ResponseMutualFundSchema,
    status: Type.String({ description: 'Status of the response', examples: ['ok'] }),
  },
  { ref: 'GetMutualFundsWorldPurchaseInfo_200_response' },
)

export type GetMutualFundsWorldPurchaseInfo200Response = Static<
  typeof GetMutualFundsWorldPurchaseInfo200ResponseSchema
>

export const GetMutualFundsWorldRatings200ResponseMutualFundSchema = Type.Object(
  { ratings: Type.Optional(ResponseMutualFundWorldRatingsSchema) },
  {
    ref: 'GetMutualFundsWorldRatings_200_response_mutual_fund',
    description: 'Mutual fund information',
  },
)

export type GetMutualFundsWorldRatings200ResponseMutualFund = Static<
  typeof GetMutualFundsWorldRatings200ResponseMutualFundSchema
>

export const GetMutualFundsWorldRatings200ResponseSchema = Type.Object(
  {
    mutual_fund: GetMutualFundsWorldRatings200ResponseMutualFundSchema,
    status: Type.String({ description: 'Status of the response', examples: ['ok'] }),
  },
  { ref: 'GetMutualFundsWorldRatings_200_response' },
)

export type GetMutualFundsWorldRatings200Response = Static<
  typeof GetMutualFundsWorldRatings200ResponseSchema
>

export const GetMutualFundsWorldRisk200ResponseMutualFundSchema = Type.Object(
  { risk: Type.Optional(ResponseMutualFundWorldRiskSchema) },
  {
    ref: 'GetMutualFundsWorldRisk_200_response_mutual_fund',
    description: 'Mutual fund information',
  },
)

export type GetMutualFundsWorldRisk200ResponseMutualFund = Static<
  typeof GetMutualFundsWorldRisk200ResponseMutualFundSchema
>

export const GetMutualFundsWorldRisk200ResponseSchema = Type.Object(
  {
    mutual_fund: GetMutualFundsWorldRisk200ResponseMutualFundSchema,
    status: Type.String({ description: 'Status of the response', examples: ['ok'] }),
  },
  { ref: 'GetMutualFundsWorldRisk_200_response' },
)

export type GetMutualFundsWorldRisk200Response = Static<
  typeof GetMutualFundsWorldRisk200ResponseSchema
>

export const GetMutualFundsWorldSummary200ResponseMutualFundSchema = Type.Object(
  { summary: Type.Optional(ResponseMutualFundWorldSummarySchema) },
  {
    ref: 'GetMutualFundsWorldSummary_200_response_mutual_fund',
    description: 'Mutual fund information',
  },
)

export type GetMutualFundsWorldSummary200ResponseMutualFund = Static<
  typeof GetMutualFundsWorldSummary200ResponseMutualFundSchema
>

export const GetMutualFundsWorldSummary200ResponseSchema = Type.Object(
  {
    mutual_fund: GetMutualFundsWorldSummary200ResponseMutualFundSchema,
    status: Type.String({ description: 'Status of the response', examples: ['ok'] }),
  },
  { ref: 'GetMutualFundsWorldSummary_200_response' },
)

export type GetMutualFundsWorldSummary200Response = Static<
  typeof GetMutualFundsWorldSummary200ResponseSchema
>

export const GetMutualFundsWorldSustainability200ResponseMutualFundSchema = Type.Object(
  { sustainability: Type.Optional(ResponseMutualFundWorldSustainabilitySchema) },
  {
    ref: 'GetMutualFundsWorldSustainability_200_response_mutual_fund',
    description: 'Mutual fund information',
  },
)

export type GetMutualFundsWorldSustainability200ResponseMutualFund = Static<
  typeof GetMutualFundsWorldSustainability200ResponseMutualFundSchema
>

export const GetMutualFundsWorldSustainability200ResponseSchema = Type.Object(
  {
    mutual_fund: GetMutualFundsWorldSustainability200ResponseMutualFundSchema,
    status: Type.String({ description: 'Status of the response', examples: ['ok'] }),
  },
  { ref: 'GetMutualFundsWorldSustainability_200_response' },
)

export type GetMutualFundsWorldSustainability200Response = Static<
  typeof GetMutualFundsWorldSustainability200ResponseSchema
>

export const GetTimeSeriesNatr200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['NATR - Normalized Average True Range'],
    }),
    time_period: Type.Integer({
      description: 'The time period used for calculation in the indicator',
      examples: [14],
    }),
  },
  {
    ref: 'GetTimeSeriesNatr_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesNatr200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesNatr200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesNatr200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesNatr200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesNatr_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesNatr200ResponseMeta = Static<typeof GetTimeSeriesNatr200ResponseMetaSchema>

export const GetTimeSeriesNatr200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    natr: Type.String({ description: 'natr value', examples: ['0.09862'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesNatr_200_response_values_inner' },
)

export type GetTimeSeriesNatr200ResponseValuesInner = Static<
  typeof GetTimeSeriesNatr200ResponseValuesInnerSchema
>

export const GetTimeSeriesNatr200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesNatr200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesNatr200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesNatr_200_response' },
)

export type GetTimeSeriesNatr200Response = Static<typeof GetTimeSeriesNatr200ResponseSchema>

export const GetTimeSeriesObv200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['OBV - On Balance Volume'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
  },
  {
    ref: 'GetTimeSeriesObv_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesObv200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesObv200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesObv200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesObv200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesObv_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesObv200ResponseMeta = Static<typeof GetTimeSeriesObv200ResponseMetaSchema>

export const GetTimeSeriesObv200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    obv: Type.String({ description: 'obv value', examples: ['540374.0'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesObv_200_response_values_inner' },
)

export type GetTimeSeriesObv200ResponseValuesInner = Static<
  typeof GetTimeSeriesObv200ResponseValuesInnerSchema
>

export const GetTimeSeriesObv200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesObv200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesObv200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesObv_200_response' },
)

export type GetTimeSeriesObv200Response = Static<typeof GetTimeSeriesObv200ResponseSchema>

export const GetTimeSeriesPercentB200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['PERCENT_B - %B Indicator'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
    time_period: Type.Integer({
      description: 'The time period used for calculation in the indicator',
      examples: [20],
    }),
    sd: Type.Number({
      description: 'The standard deviation applied in the calculation',
      examples: [2],
    }),
    ma_type: Type.String({ description: 'The type of moving average used', examples: ['SMA'] }),
  },
  {
    ref: 'GetTimeSeriesPercent_B_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesPercentB200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesPercentB200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesPercentB200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesPercentB200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesPercent_B_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesPercentB200ResponseMeta = Static<
  typeof GetTimeSeriesPercentB200ResponseMetaSchema
>

export const GetTimeSeriesPercentB200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    percent_b: Type.String({ description: 'Percent_b value', examples: ['0.11981'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesPercent_B_200_response_values_inner' },
)

export type GetTimeSeriesPercentB200ResponseValuesInner = Static<
  typeof GetTimeSeriesPercentB200ResponseValuesInnerSchema
>

export const GetTimeSeriesPercentB200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesPercentB200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesPercentB200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesPercent_B_200_response' },
)

export type GetTimeSeriesPercentB200Response = Static<typeof GetTimeSeriesPercentB200ResponseSchema>

export const GetTimeSeriesPivotPointsHL200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['PIVOT_POINTS_HL - Pivot Points (High/Low)'],
    }),
    time_period: Type.Integer({
      description: 'The time period used for calculation in the indicator',
      examples: [10],
    }),
  },
  {
    ref: 'GetTimeSeriesPivotPointsHL_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesPivotPointsHL200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesPivotPointsHL200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesPivotPointsHL200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({
      indicator: Type.Optional(GetTimeSeriesPivotPointsHL200ResponseMetaIndicatorSchema),
    }),
  ],
  {
    ref: 'GetTimeSeriesPivotPointsHL_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesPivotPointsHL200ResponseMeta = Static<
  typeof GetTimeSeriesPivotPointsHL200ResponseMetaSchema
>

export const GetTimeSeriesPivotPointsHL200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    pivot_point_h: Type.Integer({
      description: '`1` if it is a high pivot point, otherwise `0`',
      examples: [1],
    }),
    pivot_point_l: Type.Integer({
      description: '`1` if it is a low pivot point, otherwise `0`',
      examples: [0],
    }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesPivotPointsHL_200_response_values_inner' },
)

export type GetTimeSeriesPivotPointsHL200ResponseValuesInner = Static<
  typeof GetTimeSeriesPivotPointsHL200ResponseValuesInnerSchema
>

export const GetTimeSeriesPivotPointsHL200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesPivotPointsHL200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesPivotPointsHL200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesPivotPointsHL_200_response' },
)

export type GetTimeSeriesPivotPointsHL200Response = Static<
  typeof GetTimeSeriesPivotPointsHL200ResponseSchema
>

export const GetTimeSeriesPlusDI200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['PLUS_DI - Plus Directional Indicator'],
    }),
    time_period: Type.Integer({
      description: 'The time period used for calculation in the indicator',
      examples: [9],
    }),
  },
  {
    ref: 'GetTimeSeriesPlusDI_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesPlusDI200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesPlusDI200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesPlusDI200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesPlusDI200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesPlusDI_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesPlusDI200ResponseMeta = Static<
  typeof GetTimeSeriesPlusDI200ResponseMetaSchema
>

export const GetTimeSeriesPlusDI200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    plus_di: Type.String({ description: 'plus_di value', examples: ['7.69578'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesPlusDI_200_response_values_inner' },
)

export type GetTimeSeriesPlusDI200ResponseValuesInner = Static<
  typeof GetTimeSeriesPlusDI200ResponseValuesInnerSchema
>

export const GetTimeSeriesPlusDI200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesPlusDI200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesPlusDI200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesPlusDI_200_response' },
)

export type GetTimeSeriesPlusDI200Response = Static<typeof GetTimeSeriesPlusDI200ResponseSchema>

export const GetTimeSeriesPlusDM200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['PLUS_DM - Plus Directional Movement'],
    }),
    time_period: Type.Integer({ description: 'Number of periods to average over', examples: [9] }),
  },
  {
    ref: 'GetTimeSeriesPlusDM_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesPlusDM200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesPlusDM200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesPlusDM200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesPlusDM200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesPlusDM_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesPlusDM200ResponseMeta = Static<
  typeof GetTimeSeriesPlusDM200ResponseMetaSchema
>

export const GetTimeSeriesPlusDM200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    plus_dm: Type.String({ description: 'plus_dm value', examples: ['0.159'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesPlusDM_200_response_values_inner' },
)

export type GetTimeSeriesPlusDM200ResponseValuesInner = Static<
  typeof GetTimeSeriesPlusDM200ResponseValuesInnerSchema
>

export const GetTimeSeriesPlusDM200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesPlusDM200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesPlusDM200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesPlusDM_200_response' },
)

export type GetTimeSeriesPlusDM200Response = Static<typeof GetTimeSeriesPlusDM200ResponseSchema>

export const GetTimeSeriesPpo200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['PPO - Percentage Price Oscillator'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
    fast_period: Type.Integer({
      description: 'The shorter time period for calculation',
      examples: [12],
    }),
    slow_period: Type.Integer({
      description: 'The longer time period for calculation',
      examples: [26],
    }),
    ma_type: Type.String({ description: 'The type of moving average used', examples: ['SMA'] }),
  },
  {
    ref: 'GetTimeSeriesPpo_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesPpo200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesPpo200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesPpo200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesPpo200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesPpo_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesPpo200ResponseMeta = Static<typeof GetTimeSeriesPpo200ResponseMetaSchema>

export const GetTimeSeriesPpo200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    ppo: Type.String({ description: 'PPO value', examples: ['-0.2696'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesPpo_200_response_values_inner' },
)

export type GetTimeSeriesPpo200ResponseValuesInner = Static<
  typeof GetTimeSeriesPpo200ResponseValuesInnerSchema
>

export const GetTimeSeriesPpo200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesPpo200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesPpo200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesPpo_200_response' },
)

export type GetTimeSeriesPpo200Response = Static<typeof GetTimeSeriesPpo200ResponseSchema>

export const PressReleasesListParameters200ResponseSchema = Type.Object(
  {
    press_releases: Type.Array(PressReleaseSchema, { description: 'List of press releases' }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
    pagination: PressReleasePaginationSchema,
  },
  { ref: 'PressReleasesListParameters_200_response' },
)

export type PressReleasesListParameters200Response = Static<
  typeof PressReleasesListParameters200ResponseSchema
>

export const GetPrice200ResponseSchema = Type.Object(
  {
    price: Type.String({
      description: 'Real-time or the latest available price',
      examples: ['200.99001'],
    }),
  },
  { ref: 'GetPrice_200_response' },
)

export type GetPrice200Response = Static<typeof GetPrice200ResponseSchema>

export const GetPriceTarget200ResponseMetaSchema = Type.Object(
  {
    symbol: Type.String({ description: 'Symbol ticker of the instrument', examples: ['AAPL'] }),
    name: Type.String({ description: 'Name of the instrument', examples: ['Apple Inc'] }),
    currency: Type.String({
      description: 'Currency in which the instrument is traded',
      examples: ['USD'],
    }),
    exchange_timezone: Type.String({
      description: 'Timezone of the exchange',
      examples: ['America/New_York'],
    }),
    exchange: Type.String({
      description: 'Exchange where the instrument is traded',
      examples: ['NASDAQ'],
    }),
    mic_code: Type.String({
      description: 'Market identifier code (MIC) under ISO 10383 standard',
      examples: ['XNGS'],
    }),
    type: Type.String({ description: 'Type of the instrument', examples: ['Common Stock'] }),
  },
  { ref: 'GetPriceTarget_200_response_meta', description: 'Meta information about the security' },
)

export type GetPriceTarget200ResponseMeta = Static<typeof GetPriceTarget200ResponseMetaSchema>

export const GetPriceTarget200ResponsePriceTargetSchema = Type.Object(
  {
    high: Type.Optional(
      Type.Number({ description: 'Highest price target given by an analyst', examples: [220] }),
    ),
    median: Type.Optional(
      Type.Number({ description: 'Median price target given across analysts', examples: [185] }),
    ),
    low: Type.Optional(
      Type.Number({ description: 'Lowest price target given by an analyst', examples: [136] }),
    ),
    average: Type.Optional(
      Type.Number({
        description: 'Average price target given across analysts',
        examples: [184.01],
      }),
    ),
    current: Type.Optional(
      Type.Number({ description: 'Current price from of a security', examples: [169.5672] }),
    ),
    currency: Type.String({
      description: 'Currency in which the price targets values are quoted',
      examples: ['USD'],
    }),
  },
  { ref: 'GetPriceTarget_200_response_price_target', description: 'Price target information' },
)

export type GetPriceTarget200ResponsePriceTarget = Static<
  typeof GetPriceTarget200ResponsePriceTargetSchema
>

export const GetPriceTarget200ResponseSchema = Type.Object(
  {
    meta: GetPriceTarget200ResponseMetaSchema,
    price_target: GetPriceTarget200ResponsePriceTargetSchema,
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetPriceTarget_200_response' },
)

export type GetPriceTarget200Response = Static<typeof GetPriceTarget200ResponseSchema>

export const GetProfile200ResponseSchema = Type.Object(
  {
    symbol: Type.String({ description: 'Ticker of the company', examples: ['AAPL'] }),
    name: Type.String({ description: 'Name of the company', examples: ['Apple Inc'] }),
    exchange: Type.String({
      description: 'Exchange name where the company is listed',
      examples: ['NASDAQ'],
    }),
    mic_code: Type.String({
      description: 'Market Identifier Code (MIC) under ISO 10383 standard',
      examples: ['XNAS'],
    }),
    sector: Type.Optional(
      Type.String({
        description: 'Sector at which the company operates',
        examples: ['Technology'],
      }),
    ),
    industry: Type.Optional(
      Type.String({
        description: 'Industry at which company operates',
        examples: ['Consumer Electronics'],
      }),
    ),
    employees: Type.Optional(
      Type.Integer({ description: 'Number of employees in the company', examples: [147000] }),
    ),
    website: Type.Optional(
      Type.String({ description: 'Website of the company', examples: ['http://www.apple.com'] }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'Description of the company activities',
        examples: [
          'Apple Inc. designs, manufactures, and markets smartphones, personal computers, tablets, wearables, and...',
        ],
      }),
    ),
    type: Type.Optional(
      Type.String({ description: 'Issue type of the stock', examples: ['Common Stock'] }),
    ),
    CEO: Type.Optional(
      Type.String({
        description: 'Name of the CEO of the company',
        examples: ['Mr. Timothy D. Cook'],
      }),
    ),
    address: Type.Optional(
      Type.String({
        description: 'Street address of the company if presented',
        examples: ['One Apple Park Way'],
      }),
    ),
    address2: Type.Optional(
      Type.String({
        description: 'Secondary address of the company if presented',
        examples: ['Cupertino, CA 95014'],
      }),
    ),
    city: Type.Optional(
      Type.String({ description: 'City of the company if presented', examples: ['Cupertino'] }),
    ),
    zip: Type.Optional(
      Type.String({ description: 'ZIP code of the company if presented', examples: ['95014'] }),
    ),
    state: Type.Optional(
      Type.String({ description: 'State of the company if presented', examples: ['CA'] }),
    ),
    country: Type.Optional(
      Type.String({ description: 'Country of the company if presented', examples: ['US'] }),
    ),
    phone: Type.Optional(
      Type.String({
        description: 'Phone number of the company if presented',
        examples: ['408-996-1010'],
      }),
    ),
  },
  { ref: 'GetProfile_200_response' },
)

export type GetProfile200Response = Static<typeof GetProfile200ResponseSchema>

export const GetQuote200ResponseFiftyTwoWeekSchema = Type.Object(
  {
    low: Type.Optional(Type.String({ description: '52-week low price', examples: ['103.10000'] })),
    high: Type.Optional(
      Type.String({ description: '52-week high price', examples: ['157.25999'] }),
    ),
    low_change: Type.Optional(
      Type.String({ description: 'Current price - 52-week low', examples: ['45.75001'] }),
    ),
    high_change: Type.Optional(
      Type.String({ description: 'Current price - 52-week high', examples: ['-8.40999'] }),
    ),
    low_change_percent: Type.Optional(
      Type.String({ description: 'Percentage change from 52-week low', examples: ['44.37440'] }),
    ),
    high_change_percent: Type.Optional(
      Type.String({ description: 'Percentage change from 52-week high', examples: ['-5.34782'] }),
    ),
    range: Type.Optional(
      Type.String({
        description: 'Range between 52-week low and high',
        examples: ['103.099998 - 157.259995'],
      }),
    ),
  },
  { ref: 'GetQuote_200_response_fifty_two_week', description: 'Collection of 52-week metrics' },
)

export type GetQuote200ResponseFiftyTwoWeek = Static<typeof GetQuote200ResponseFiftyTwoWeekSchema>

export const GetQuote200ResponseSchema = Type.Object(
  {
    symbol: Type.String({ description: 'Symbol passed', examples: ['AAPL'] }),
    name: Type.String({ description: 'Name of the instrument', examples: ['Apple Inc'] }),
    exchange: Type.Optional(
      Type.String({ description: 'Exchange where instrument is traded', examples: ['NASDAQ'] }),
    ),
    mic_code: Type.Optional(
      Type.String({
        description:
          'Market identifier code (MIC) under ISO 10383 standard. Available for stocks, ETFs, mutual funds, bonds',
        examples: ['XNAS'],
      }),
    ),
    currency: Type.Optional(
      Type.String({
        description:
          'Currency in which the equity is denominated. Available for stocks, ETFs, mutual funds, bonds',
        examples: ['USD'],
      }),
    ),
    datetime: Type.String({
      description:
        'Datetime in defined timezone referring to when the bar with specified interval was opened',
      examples: ['2021-09-16'],
    }),
    timestamp: Type.Integer({
      description: 'Unix timestamp representing the opening candle of the specified interval',
      examples: [1631772000],
    }),
    last_quote_at: Type.Optional(
      Type.Integer({ description: 'Unix timestamp of last minute candle', examples: [1631772000] }),
    ),
    open: Type.String({
      description: 'Price at the opening of current bar',
      examples: ['148.44000'],
    }),
    high: Type.String({
      description: 'Highest price which occurred during the current bar',
      examples: ['148.96840'],
    }),
    low: Type.String({
      description: 'Lowest price which occurred during the current bar',
      examples: ['147.22099'],
    }),
    close: Type.String({
      description: 'Close price at the end of the bar',
      examples: ['148.85001'],
    }),
    volume: Type.Optional(
      Type.String({
        description: 'Trading volume during the bar. Available not for all instrument types',
        examples: ['67903927'],
      }),
    ),
    previous_close: Type.String({
      description: 'Close price at the end of the previous bar',
      examples: ['149.09000'],
    }),
    change: Type.String({ description: 'Close - previous_close', examples: ['-0.23999'] }),
    percent_change: Type.String({
      description: '(Close - previous_close) / previous_close * 100',
      examples: ['-0.16097'],
    }),
    average_volume: Type.Optional(
      Type.String({
        description:
          'Average volume of the specified period. Available not for all instrument types',
        examples: ['83571571'],
      }),
    ),
    rolling_1d_change: Type.Optional(
      Type.String({
        description:
          'Percent change in price between the current and the backward one, where period is 1 day. Available for crypto',
        examples: ['123.123'],
      }),
    ),
    rolling_7d_change: Type.Optional(
      Type.String({
        description:
          'Percent change in price between the current and the backward one, where period is 7 days. Available for crypto',
        examples: ['123.123'],
      }),
    ),
    rolling_change: Type.Optional(
      Type.String({
        description:
          'Percent change in price between the current and the backward one, where period specified in request param rolling_period. Available for crypto',
        examples: ['123.123'],
      }),
    ),
    is_market_open: Type.Boolean({
      description: 'True if market is open; false if closed',
      examples: [false],
    }),
    fifty_two_week: GetQuote200ResponseFiftyTwoWeekSchema,
    extended_change: Type.Optional(
      Type.String({
        description:
          'Diff between the regular close price and the latest extended price. Displayed only if prepost is true',
        examples: ['0.09'],
      }),
    ),
    extended_percent_change: Type.Optional(
      Type.String({
        description:
          'Percent change in price between the regular close price and the latest extended price. Displayed only if prepost is true',
        examples: ['0.05'],
      }),
    ),
    extended_price: Type.Optional(
      Type.String({
        description: 'Latest extended price. Displayed only if prepost is true',
        examples: ['125.22'],
      }),
    ),
    extended_timestamp: Type.Optional(
      Type.Integer({
        description: 'Unix timestamp of the last extended price. Displayed only if prepost is true',
        examples: [1649845281],
      }),
    ),
  },
  { ref: 'GetQuote_200_response' },
)

export type GetQuote200Response = Static<typeof GetQuote200ResponseSchema>

export const GetRecommendations200ResponseMetaSchema = Type.Object(
  {
    symbol: Type.String({ description: 'Symbol ticker of the instrument', examples: ['AAPL'] }),
    name: Type.String({ description: 'Name of the instrument', examples: ['Apple Inc'] }),
    currency: Type.String({
      description: 'Currency in which the instrument is traded',
      examples: ['USD'],
    }),
    exchange_timezone: Type.String({
      description: 'Timezone of the exchange',
      examples: ['America/New_York'],
    }),
    exchange: Type.String({
      description: 'Exchange where the instrument is traded',
      examples: ['NASDAQ'],
    }),
    mic_code: Type.String({
      description: 'Market identifier code (MIC) under ISO 10383 standard',
      examples: ['XNGS'],
    }),
    type: Type.String({ description: 'Type of the instrument', examples: ['Common Stock'] }),
  },
  { ref: 'GetRecommendations_200_response_meta', description: 'Metadata about the symbol' },
)

export type GetRecommendations200ResponseMeta = Static<
  typeof GetRecommendations200ResponseMetaSchema
>

export const GetRecommendations200ResponseTrendsCurrentMonthSchema = Type.Object(
  {
    strong_buy: Type.Optional(
      Type.Integer({
        description: 'Number of analysts that give a strong buy recommendation',
        examples: [13],
      }),
    ),
    buy: Type.Optional(
      Type.Integer({
        description: 'Number of analysts that give a buy recommendation',
        examples: [20],
      }),
    ),
    hold: Type.Optional(
      Type.Integer({
        description: 'Number of analysts that give a hold recommendation',
        examples: [8],
      }),
    ),
    sell: Type.Optional(
      Type.Integer({
        description: 'Number of analysts that give a sell recommendation',
        examples: [0],
      }),
    ),
    strong_sell: Type.Optional(
      Type.Integer({
        description: 'Number of analysts that give a strong sell recommendation',
        examples: [0],
      }),
    ),
  },
  {
    ref: 'GetRecommendations_200_response_trends_current_month',
    description: 'Current month recommendations',
  },
)

export type GetRecommendations200ResponseTrendsCurrentMonth = Static<
  typeof GetRecommendations200ResponseTrendsCurrentMonthSchema
>

export const GetRecommendations200ResponseTrendsPreviousMonthSchema = Type.Object(
  {
    strong_buy: Type.Optional(
      Type.Integer({
        description: 'Number of analysts that give a strong buy recommendation',
        examples: [13],
      }),
    ),
    buy: Type.Optional(
      Type.Integer({
        description: 'Number of analysts that give a buy recommendation',
        examples: [20],
      }),
    ),
    hold: Type.Optional(
      Type.Integer({
        description: 'Number of analysts that give a hold recommendation',
        examples: [8],
      }),
    ),
    sell: Type.Optional(
      Type.Integer({
        description: 'Number of analysts that give a sell recommendation',
        examples: [0],
      }),
    ),
    strong_sell: Type.Optional(
      Type.Integer({
        description: 'Number of analysts that give a strong sell recommendation',
        examples: [0],
      }),
    ),
  },
  {
    ref: 'GetRecommendations_200_response_trends_previous_month',
    description: 'Previous month recommendations',
  },
)

export type GetRecommendations200ResponseTrendsPreviousMonth = Static<
  typeof GetRecommendations200ResponseTrendsPreviousMonthSchema
>

export const GetRecommendations200ResponseTrends2MonthsAgoSchema = Type.Object(
  {
    strong_buy: Type.Optional(
      Type.Integer({
        description: 'Number of analysts that give a strong buy recommendation',
        examples: [13],
      }),
    ),
    buy: Type.Optional(
      Type.Integer({
        description: 'Number of analysts that give a buy recommendation',
        examples: [20],
      }),
    ),
    hold: Type.Optional(
      Type.Integer({
        description: 'Number of analysts that give a hold recommendation',
        examples: [8],
      }),
    ),
    sell: Type.Optional(
      Type.Integer({
        description: 'Number of analysts that give a sell recommendation',
        examples: [0],
      }),
    ),
    strong_sell: Type.Optional(
      Type.Integer({
        description: 'Number of analysts that give a strong sell recommendation',
        examples: [0],
      }),
    ),
  },
  {
    ref: 'GetRecommendations_200_response_trends_2_months_ago',
    description: 'Two months ago recommendations',
  },
)

export type GetRecommendations200ResponseTrends2MonthsAgo = Static<
  typeof GetRecommendations200ResponseTrends2MonthsAgoSchema
>

export const GetRecommendations200ResponseTrends3MonthsAgoSchema = Type.Object(
  {
    strong_buy: Type.Optional(
      Type.Integer({
        description: 'Number of analysts that give a strong buy recommendation',
        examples: [13],
      }),
    ),
    buy: Type.Optional(
      Type.Integer({
        description: 'Number of analysts that give a buy recommendation',
        examples: [20],
      }),
    ),
    hold: Type.Optional(
      Type.Integer({
        description: 'Number of analysts that give a hold recommendation',
        examples: [8],
      }),
    ),
    sell: Type.Optional(
      Type.Integer({
        description: 'Number of analysts that give a sell recommendation',
        examples: [0],
      }),
    ),
    strong_sell: Type.Optional(
      Type.Integer({
        description: 'Number of analysts that give a strong sell recommendation',
        examples: [0],
      }),
    ),
  },
  {
    ref: 'GetRecommendations_200_response_trends_3_months_ago',
    description: 'Three months ago recommendations',
  },
)

export type GetRecommendations200ResponseTrends3MonthsAgo = Static<
  typeof GetRecommendations200ResponseTrends3MonthsAgoSchema
>

export const GetRecommendations200ResponseTrendsSchema = Type.Object(
  {
    current_month: Type.Optional(GetRecommendations200ResponseTrendsCurrentMonthSchema),
    previous_month: Type.Optional(GetRecommendations200ResponseTrendsPreviousMonthSchema),
    '2_months_ago': Type.Optional(GetRecommendations200ResponseTrends2MonthsAgoSchema),
    '3_months_ago': Type.Optional(GetRecommendations200ResponseTrends3MonthsAgoSchema),
  },
  { ref: 'GetRecommendations_200_response_trends', description: 'Analyst recommendations trends' },
)

export type GetRecommendations200ResponseTrends = Static<
  typeof GetRecommendations200ResponseTrendsSchema
>

export const GetRecommendations200ResponseSchema = Type.Object(
  {
    meta: GetRecommendations200ResponseMetaSchema,
    trends: GetRecommendations200ResponseTrendsSchema,
    rating: Type.Optional(
      Type.Number({
        description:
          "Rating from 0 to 10 represents overall analysts' recommendation. 0 to 2 - strong sell, 2 to 4 - sell, 4 to 6 - hold, 6 to 8 - buy, 8 to 10 - strong buy.",
        examples: [8.2],
      }),
    ),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetRecommendations_200_response' },
)

export type GetRecommendations200Response = Static<typeof GetRecommendations200ResponseSchema>

export const GetRevenueEstimate200ResponseRevenueEstimateInnerSchema = Type.Object(
  {
    date: Type.Optional(
      Type.String({ description: 'Date of the estimate', examples: ['2022-09-30'] }),
    ),
    period: Type.Optional(
      Type.String({
        description:
          'Period of estimation, can be `current_quarter`, `next_quarter`, `current_year`, or `next_year`',
        examples: ['current_quarter'],
      }),
    ),
    number_of_analysts: Type.Optional(
      Type.Integer({ description: 'Number of analysts that made the estimation', examples: [24] }),
    ),
    avg_estimate: Type.Optional(
      Type.Number({ description: 'Average estimation across analysts', examples: [88631500000] }),
    ),
    low_estimate: Type.Optional(
      Type.Number({
        description: 'Lowest estimation given by an analyst',
        examples: [85144300000],
      }),
    ),
    high_estimate: Type.Optional(
      Type.Number({
        description: 'Highest estimation given by an analyst',
        examples: [92794900000],
      }),
    ),
    year_ago_sales: Type.Optional(
      Type.Number({
        description: 'Total revenue received a year ago relative to period',
        examples: [83360000000],
      }),
    ),
    sales_growth: Type.Optional(
      Type.Number({
        description:
          'Estimated sales growth of the period in relation to year-ago sales in prc (%)',
        examples: [0.06],
      }),
    ),
  },
  { ref: 'GetRevenueEstimate_200_response_revenue_estimate_inner' },
)

export type GetRevenueEstimate200ResponseRevenueEstimateInner = Static<
  typeof GetRevenueEstimate200ResponseRevenueEstimateInnerSchema
>

export const GetRevenueEstimate200ResponseSchema = Type.Object(
  {
    meta: GetEarningsEstimate200ResponseMetaSchema,
    revenue_estimate: Type.Array(GetRevenueEstimate200ResponseRevenueEstimateInnerSchema, {
      description: 'Revenue estimate data',
    }),
    status: Type.String({ description: 'Status of the response', examples: ['ok'] }),
  },
  { ref: 'GetRevenueEstimate_200_response' },
)

export type GetRevenueEstimate200Response = Static<typeof GetRevenueEstimate200ResponseSchema>

export const GetTimeSeriesRoc200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['ROC - Rate of change'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
    time_period: Type.Integer({
      description: 'The time period used for calculation',
      examples: [9],
    }),
  },
  {
    ref: 'GetTimeSeriesRoc_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesRoc200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesRoc200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesRoc200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesRoc200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesRoc_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesRoc200ResponseMeta = Static<typeof GetTimeSeriesRoc200ResponseMetaSchema>

export const GetTimeSeriesRoc200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    roc: Type.String({ description: 'roc value', examples: ['-0.56383'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesRoc_200_response_values_inner' },
)

export type GetTimeSeriesRoc200ResponseValuesInner = Static<
  typeof GetTimeSeriesRoc200ResponseValuesInnerSchema
>

export const GetTimeSeriesRoc200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesRoc200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesRoc200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesRoc_200_response' },
)

export type GetTimeSeriesRoc200Response = Static<typeof GetTimeSeriesRoc200ResponseSchema>

export const GetTimeSeriesRocp200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['ROCP - Rate of change percentage'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
    time_period: Type.Integer({ description: 'Number of periods to average over', examples: [9] }),
  },
  {
    ref: 'GetTimeSeriesRocp_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesRocp200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesRocp200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesRocp200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesRocp200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesRocp_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesRocp200ResponseMeta = Static<typeof GetTimeSeriesRocp200ResponseMetaSchema>

export const GetTimeSeriesRocp200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    rocp: Type.String({ description: 'ROCP value', examples: ['-0.00564'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesRocp_200_response_values_inner' },
)

export type GetTimeSeriesRocp200ResponseValuesInner = Static<
  typeof GetTimeSeriesRocp200ResponseValuesInnerSchema
>

export const GetTimeSeriesRocp200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesRocp200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesRocp200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesRocp_200_response' },
)

export type GetTimeSeriesRocp200Response = Static<typeof GetTimeSeriesRocp200ResponseSchema>

export const GetTimeSeriesRocr200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['ROCR - Rate of change ratio'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
    time_period: Type.Integer({ description: 'Number of periods to average over', examples: [9] }),
  },
  {
    ref: 'GetTimeSeriesRocr_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesRocr200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesRocr200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesRocr200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesRocr200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesRocr_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesRocr200ResponseMeta = Static<typeof GetTimeSeriesRocr200ResponseMetaSchema>

export const GetTimeSeriesRocr200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    rocr: Type.String({ description: 'ROCR value', examples: ['0.99436'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesRocr_200_response_values_inner' },
)

export type GetTimeSeriesRocr200ResponseValuesInner = Static<
  typeof GetTimeSeriesRocr200ResponseValuesInnerSchema
>

export const GetTimeSeriesRocr200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesRocr200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesRocr200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesRocr_200_response' },
)

export type GetTimeSeriesRocr200Response = Static<typeof GetTimeSeriesRocr200ResponseSchema>

export const GetTimeSeriesRocr100200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['ROCR100 - Rate of change ratio 100 scale'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
    time_period: Type.Integer({
      description: 'The time period used for calculation in the indicator',
      examples: [9],
    }),
  },
  {
    ref: 'GetTimeSeriesRocr100_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesRocr100200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesRocr100200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesRocr100200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesRocr100200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesRocr100_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesRocr100200ResponseMeta = Static<
  typeof GetTimeSeriesRocr100200ResponseMetaSchema
>

export const GetTimeSeriesRocr100200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    rocr100: Type.String({ description: 'rocr100 value', examples: ['99.43617'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesRocr100_200_response_values_inner' },
)

export type GetTimeSeriesRocr100200ResponseValuesInner = Static<
  typeof GetTimeSeriesRocr100200ResponseValuesInnerSchema
>

export const GetTimeSeriesRocr100200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesRocr100200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesRocr100200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesRocr100_200_response' },
)

export type GetTimeSeriesRocr100200Response = Static<typeof GetTimeSeriesRocr100200ResponseSchema>

export const GetTimeSeriesRsi200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['RSI - Relative Strength Index'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
    time_period: Type.Integer({
      description: 'The time period used for calculation in the indicator',
      examples: [14],
    }),
  },
  {
    ref: 'GetTimeSeriesRsi_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesRsi200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesRsi200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesRsi200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesRsi200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesRsi_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesRsi200ResponseMeta = Static<typeof GetTimeSeriesRsi200ResponseMetaSchema>

export const GetTimeSeriesRsi200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    rsi: Type.String({ description: 'RSI value', examples: ['16.57887'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesRsi_200_response_values_inner' },
)

export type GetTimeSeriesRsi200ResponseValuesInner = Static<
  typeof GetTimeSeriesRsi200ResponseValuesInnerSchema
>

export const GetTimeSeriesRsi200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesRsi200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesRsi200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesRsi_200_response' },
)

export type GetTimeSeriesRsi200Response = Static<typeof GetTimeSeriesRsi200ResponseSchema>

export const GetTimeSeriesRvol200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['RVOL - Relative Volume Indicator'],
    }),
    time_period: Type.Integer({
      description: 'The time period used for calculation in the indicator',
      examples: [14],
    }),
  },
  {
    ref: 'GetTimeSeriesRvol_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesRvol200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesRvol200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesRvol200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesRvol200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesRvol_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesRvol200ResponseMeta = Static<typeof GetTimeSeriesRvol200ResponseMetaSchema>

export const GetTimeSeriesRvol200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    rvol: Type.String({ description: 'RVOL value', examples: ['2.9054'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesRvol_200_response_values_inner' },
)

export type GetTimeSeriesRvol200ResponseValuesInner = Static<
  typeof GetTimeSeriesRvol200ResponseValuesInnerSchema
>

export const GetTimeSeriesRvol200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesRvol200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesRvol200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesRvol_200_response' },
)

export type GetTimeSeriesRvol200Response = Static<typeof GetTimeSeriesRvol200ResponseSchema>

export const GetSourceSanctionedEntities200ResponseSchema = Type.Object(
  {
    sanctions: Type.Array(ResponseSanctionedEntitiySchema, {
      description: 'List of sanctioned entities',
    }),
    count: Type.Integer({ description: 'Total number of sanctioned entities', examples: [143] }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetSourceSanctionedEntities_200_response' },
)

export type GetSourceSanctionedEntities200Response = Static<
  typeof GetSourceSanctionedEntities200ResponseSchema
>

export const GetTimeSeriesSar200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['SAR - Parabolic SAR'],
    }),
    acceleration: Type.Number({
      description: 'The acceleration factor used in the indicator calculation',
      examples: [0.02],
    }),
    maximum: Type.Number({
      description: 'The maximum value considered for the indicator calculation',
      examples: [0.2],
    }),
  },
  {
    ref: 'GetTimeSeriesSar_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesSar200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesSar200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesSar200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesSar200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesSar_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesSar200ResponseMeta = Static<typeof GetTimeSeriesSar200ResponseMetaSchema>

export const GetTimeSeriesSar200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    sar: Type.String({ description: 'SAR value', examples: ['201.54365'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesSar_200_response_values_inner' },
)

export type GetTimeSeriesSar200ResponseValuesInner = Static<
  typeof GetTimeSeriesSar200ResponseValuesInnerSchema
>

export const GetTimeSeriesSar200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesSar200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesSar200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesSar_200_response' },
)

export type GetTimeSeriesSar200Response = Static<typeof GetTimeSeriesSar200ResponseSchema>

export const GetTimeSeriesSarExt200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['SAREXT - Parabolic SAR Extended'],
    }),
    start_value: Type.Number({
      description: 'The initial value for the indicator calculation',
      examples: [0],
    }),
    offset_on_reverse: Type.Number({
      description: "The adjustment applied when the indicator's direction changes",
      examples: [0],
    }),
    acceleration_limit_long: Type.Number({
      description: 'The maximum acceleration value for long positions',
      examples: [0.02],
    }),
    acceleration_long: Type.Number({
      description: 'The acceleration value for long positions',
      examples: [0.02],
    }),
    acceleration_max_long: Type.Number({
      description: 'The highest allowed acceleration for long positions',
      examples: [0.2],
    }),
    acceleration_limit_short: Type.Number({
      description: 'The maximum acceleration value for short positions',
      examples: [0.02],
    }),
    acceleration_short: Type.Number({
      description: 'The acceleration value for short positions',
      examples: [0.02],
    }),
    acceleration_max_short: Type.Number({
      description: 'The highest allowed acceleration for short positions',
      examples: [0.2],
    }),
  },
  {
    ref: 'GetTimeSeriesSarExt_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesSarExt200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesSarExt200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesSarExt200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesSarExt200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesSarExt_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesSarExt200ResponseMeta = Static<
  typeof GetTimeSeriesSarExt200ResponseMetaSchema
>

export const GetTimeSeriesSarExt200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2025-04-02'],
    }),
    sarext: Type.String({ description: 'SAREXT value', examples: ['214.059460'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesSarExt_200_response_values_inner' },
)

export type GetTimeSeriesSarExt200ResponseValuesInner = Static<
  typeof GetTimeSeriesSarExt200ResponseValuesInnerSchema
>

export const GetTimeSeriesSarExt200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesSarExt200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesSarExt200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesSarExt_200_response' },
)

export type GetTimeSeriesSarExt200Response = Static<typeof GetTimeSeriesSarExt200ResponseSchema>

export const GetTimeSeriesSma200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['SMA - Simple Moving Average'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
    time_period: Type.Integer({
      description: 'The time period used for calculation in the indicator',
      examples: [9],
    }),
  },
  {
    ref: 'GetTimeSeriesSma_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesSma200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesSma200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesSma200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesSma200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesSma_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesSma200ResponseMeta = Static<typeof GetTimeSeriesSma200ResponseMetaSchema>

export const GetTimeSeriesSma200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    sma: Type.String({ description: 'SMA value', examples: ['201.41205'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesSma_200_response_values_inner' },
)

export type GetTimeSeriesSma200ResponseValuesInner = Static<
  typeof GetTimeSeriesSma200ResponseValuesInnerSchema
>

export const GetTimeSeriesSma200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesSma200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesSma200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesSma_200_response' },
)

export type GetTimeSeriesSma200Response = Static<typeof GetTimeSeriesSma200ResponseSchema>

export const GetSplits200ResponseMetaSchema = Type.Object(
  {
    symbol: Type.String({ description: 'Ticker symbol of instrument', examples: ['AAPL'] }),
    name: Type.String({ description: 'Name of the instrument', examples: ['Apple Inc'] }),
    currency: Type.String({
      description: 'Currency in which the instrument is denominated',
      examples: ['USD'],
    }),
    exchange: Type.String({
      description: 'Exchange where instrument is traded',
      examples: ['NASDAQ'],
    }),
    mic_code: Type.String({
      description: 'Market identifier code (MIC) under ISO 10383 standard',
      examples: ['XNAS'],
    }),
    exchange_timezone: Type.String({
      description: 'Timezone of the exchange',
      examples: ['America/New_York'],
    }),
  },
  { ref: 'GetSplits_200_response_meta', description: 'Metadata about the instrument' },
)

export type GetSplits200ResponseMeta = Static<typeof GetSplits200ResponseMetaSchema>

export const GetSplits200ResponseSplitsInnerSchema = Type.Object(
  {
    date: Type.String({ description: 'Stands for the split date', examples: ['2020-08-31'] }),
    description: Type.String({
      description: 'Specification of the split event',
      examples: ['4-for-1 split'],
    }),
    ratio: Type.Number({
      description:
        "The ratio by which the number of a company's outstanding shares of stock are increased following a stock split. For example, a `4-for-1 split` results in four times as many outstanding shares, with each share selling at one forth of its pre-split price",
      examples: [0.25],
    }),
    from_factor: Type.Number({ description: 'From factor of the split', examples: [4] }),
    to_factor: Type.Number({ description: 'To factor of the split', examples: [1] }),
  },
  { ref: 'GetSplits_200_response_splits_inner' },
)

export type GetSplits200ResponseSplitsInner = Static<typeof GetSplits200ResponseSplitsInnerSchema>

export const GetSplits200ResponseSchema = Type.Object(
  {
    meta: GetSplits200ResponseMetaSchema,
    splits: Type.Array(GetSplits200ResponseSplitsInnerSchema, {
      description: 'List of stock splits',
    }),
  },
  { ref: 'GetSplits_200_response' },
)

export type GetSplits200Response = Static<typeof GetSplits200ResponseSchema>

export const GetTimeSeriesSqrt200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['SQRT - Square Root'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
  },
  {
    ref: 'GetTimeSeriesSqrt_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesSqrt200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesSqrt200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesSqrt200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesSqrt200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesSqrt_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesSqrt200ResponseMeta = Static<typeof GetTimeSeriesSqrt200ResponseMetaSchema>

export const GetTimeSeriesSqrt200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    sqrt: Type.String({ description: 'SQRT value', examples: ['14.17921'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesSqrt_200_response_values_inner' },
)

export type GetTimeSeriesSqrt200ResponseValuesInner = Static<
  typeof GetTimeSeriesSqrt200ResponseValuesInnerSchema
>

export const GetTimeSeriesSqrt200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesSqrt200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesSqrt200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesSqrt_200_response' },
)

export type GetTimeSeriesSqrt200Response = Static<typeof GetTimeSeriesSqrt200ResponseSchema>

export const GetStatistics200ResponseMetaSchema = Type.Object(
  {
    symbol: Type.String({ description: 'Symbol ticker of instrument', examples: ['AAPL'] }),
    name: Type.String({ description: 'Name of the company', examples: ['Apple Inc'] }),
    currency: Type.String({ description: 'Currency of the instrument', examples: ['USD'] }),
    exchange: Type.String({
      description: 'Exchange where instrument is traded',
      examples: ['NASDAQ'],
    }),
    mic_code: Type.String({
      description: 'Market identifier code (MIC) under ISO 10383 standard',
      examples: ['XNAS'],
    }),
    exchange_timezone: Type.String({
      description: 'Timezone of the exchange',
      examples: ['America/New_York'],
    }),
  },
  {
    ref: 'GetStatistics_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetStatistics200ResponseMeta = Static<typeof GetStatistics200ResponseMetaSchema>

export const GetStatistics200ResponseStatisticsValuationsMetricsSchema = Type.Object(
  {
    market_capitalization: Type.Optional(
      Type.Number({
        description: "Refers to the market value of the company's outstanding shares",
        examples: [2546807865344],
      }),
    ),
    enterprise_value: Type.Optional(
      Type.Number({
        description:
          'Refers to enterprise value (EV) of the company, often used as a more comprehensive alternative to market capitalization',
        examples: [2620597731328],
      }),
    ),
    trailing_pe: Type.Optional(
      Type.Number({
        description:
          'Refers to the trailing price-to-earnings (P/E). It is calculated by taking the current stock price and dividing it by the trailing earnings per share (EPS) for the past 12 months',
        examples: [30.162493],
      }),
    ),
    forward_pe: Type.Optional(
      Type.Number({
        description:
          'Refers to the forward price-to-earnings ratio. It is calculated by dividing the current share price by the estimated future earnings per share',
        examples: [26.982489],
      }),
    ),
    peg_ratio: Type.Optional(
      Type.Number({
        description:
          'The price/earnings to growth (PEG) ratio is a price-to-earnings ratio divided by the growth rate of the earnings',
        examples: [1.4],
      }),
    ),
    price_to_sales_ttm: Type.Optional(
      Type.Number({
        description:
          'The price-to-sales (P/S) ratio is a valuation ratio that compares the market capitalization to its revenues over the last 12 months',
        examples: [7.336227],
      }),
    ),
    price_to_book_mrq: Type.Optional(
      Type.Number({
        description:
          'The price-to-book (P/B) ratio is equal to the current share price divided by the book value of all shares (BVPS) over the last quarter',
        examples: [39.68831],
      }),
    ),
    enterprise_to_revenue: Type.Optional(
      Type.Number({
        description:
          'The enterprise value-to-revenue multiple (EV/R) is a measure that compares enterprise value to revenue',
        examples: [7.549],
      }),
    ),
    enterprise_to_ebitda: Type.Optional(
      Type.Number({
        description:
          'The enterprise value-to-ebitda multiple (EV/EBITDA) is a measure that compares enterprise value to EBITDA',
        examples: [23.623],
      }),
    ),
  },
  {
    ref: 'GetStatistics_200_response_statistics_valuations_metrics',
    description: 'Valuation metrics of the company',
  },
)

export type GetStatistics200ResponseStatisticsValuationsMetrics = Static<
  typeof GetStatistics200ResponseStatisticsValuationsMetricsSchema
>

export const GetStatistics200ResponseStatisticsFinancialsIncomeStatementSchema = Type.Object(
  {
    revenue_ttm: Type.Optional(
      Type.Number({
        description: 'Refers to total revenue over the last 12 months',
        examples: [347155005440],
      }),
    ),
    revenue_per_share_ttm: Type.Optional(
      Type.Number({
        description: 'Refers to revenue per share over the last 12 months',
        examples: [20.61],
      }),
    ),
    quarterly_revenue_growth: Type.Optional(
      Type.Number({
        description: 'Refers to quarterly revenue growth year over year',
        examples: [0.364],
      }),
    ),
    gross_profit_ttm: Type.Optional(
      Type.Number({
        description: 'Refers to gross profit over the last 12 months',
        examples: [104956000000],
      }),
    ),
    ebitda: Type.Optional(
      Type.Number({
        description:
          'Refers to EBITDA (earnings before interest, taxes, depreciation, and amortization) measure; EBITDA is not calculated for banks',
        examples: [110934999040],
      }),
    ),
    net_income_to_common_ttm: Type.Optional(
      Type.Number({
        description: 'Refers to net income applicable to common shares over the last 12 months',
        examples: [86801997824],
      }),
    ),
    diluted_eps_ttm: Type.Optional(
      Type.Number({
        description: 'Refers to diluted EPS measure over the last 12 months',
        examples: [5.108],
      }),
    ),
    quarterly_earnings_growth_yoy: Type.Optional(
      Type.Number({
        description: 'Refers to quarterly earnings growth year over year',
        examples: [0.932],
      }),
    ),
  },
  {
    ref: 'GetStatistics_200_response_statistics_financials_income_statement',
    description: 'Income statement information',
  },
)

export type GetStatistics200ResponseStatisticsFinancialsIncomeStatement = Static<
  typeof GetStatistics200ResponseStatisticsFinancialsIncomeStatementSchema
>

export const GetStatistics200ResponseStatisticsFinancialsBalanceSheetSchema = Type.Object(
  {
    total_cash_mrq: Type.Optional(
      Type.Number({
        description: 'Refers to total cash measure for the most recent quarter',
        examples: [61696000000],
      }),
    ),
    total_cash_per_share_mrq: Type.Optional(
      Type.Number({
        description: 'Refers to total cash per share measure for the most recent quarter',
        examples: [3.732],
      }),
    ),
    total_debt_mrq: Type.Optional(
      Type.Number({
        description: 'Refers to total debt measure for the most recent quarter',
        examples: [135491002368],
      }),
    ),
    total_debt_to_equity_mrq: Type.Optional(
      Type.Number({
        description: 'Refers to total debt to equity measure for the most recent quarter',
        examples: [210.782],
      }),
    ),
    current_ratio_mrq: Type.Optional(
      Type.Number({
        description:
          'Refers to current ratio (total assets / total liabilities) ratio for the most recent quarter',
        examples: [1.062],
      }),
    ),
    book_value_per_share_mrq: Type.Optional(
      Type.Number({
        description: 'Refers to book value per share (BVPS) ratio for the most recent quarter',
        examples: [3.882],
      }),
    ),
  },
  {
    ref: 'GetStatistics_200_response_statistics_financials_balance_sheet',
    description: 'Balance sheet information',
  },
)

export type GetStatistics200ResponseStatisticsFinancialsBalanceSheet = Static<
  typeof GetStatistics200ResponseStatisticsFinancialsBalanceSheetSchema
>

export const GetStatistics200ResponseStatisticsFinancialsCashFlowSchema = Type.Object(
  {
    operating_cash_flow_ttm: Type.Optional(
      Type.Number({
        description: 'Refers to operating cash flow measure over the last 12 months',
        examples: [104414003200],
      }),
    ),
    levered_free_cash_flow_ttm: Type.Optional(
      Type.Number({
        description: 'Refers to levered free cash flow measure over the last 12 months',
        examples: [80625876992],
      }),
    ),
  },
  {
    ref: 'GetStatistics_200_response_statistics_financials_cash_flow',
    description: 'Cash flow information',
  },
)

export type GetStatistics200ResponseStatisticsFinancialsCashFlow = Static<
  typeof GetStatistics200ResponseStatisticsFinancialsCashFlowSchema
>

export const GetStatistics200ResponseStatisticsFinancialsSchema = Type.Object(
  {
    fiscal_year_ends: Type.Optional(
      Type.String({
        description: 'Refers to the completion of the last 12-month accounting period',
        examples: ['2020-09-26'],
      }),
    ),
    most_recent_quarter: Type.Optional(
      Type.String({
        description:
          'The most recent quarter (MRQ) refers to the fiscal quarter that most recently ended',
        examples: ['2021-06-26'],
      }),
    ),
    gross_margin: Type.Optional(
      Type.Number({
        description:
          "The portion of a company's revenue left over after direct costs are subtracted",
        examples: [46.57807],
      }),
    ),
    profit_margin: Type.Optional(
      Type.Number({
        description:
          'Refers to gross profit margin. Calculated by dividing net income by sales revenue',
        examples: [0.25004],
      }),
    ),
    operating_margin: Type.Optional(
      Type.Number({
        description: 'Operating margin is calculated by dividing operating income by net sales',
        examples: [0.28788],
      }),
    ),
    return_on_assets_ttm: Type.Optional(
      Type.Number({
        description: 'Return on assets (ROA) is calculated by dividing net income by total assets',
        examples: [0.19302],
      }),
    ),
    return_on_equity_ttm: Type.Optional(
      Type.Number({
        description:
          "Return on equity (ROE) is calculated by dividing net income by average shareholders' equity",
        examples: [1.27125],
      }),
    ),
    income_statement: Type.Optional(
      GetStatistics200ResponseStatisticsFinancialsIncomeStatementSchema,
    ),
    balance_sheet: Type.Optional(GetStatistics200ResponseStatisticsFinancialsBalanceSheetSchema),
    cash_flow: Type.Optional(GetStatistics200ResponseStatisticsFinancialsCashFlowSchema),
  },
  {
    ref: 'GetStatistics_200_response_statistics_financials',
    description: 'Financial information of the company',
  },
)

export type GetStatistics200ResponseStatisticsFinancials = Static<
  typeof GetStatistics200ResponseStatisticsFinancialsSchema
>

export const GetStatistics200ResponseStatisticsStockStatisticsSchema = Type.Object(
  {
    shares_outstanding: Type.Optional(
      Type.Number({
        description: 'Refers for the shares outstanding currently held by all its shareholders',
        examples: [16530199552],
      }),
    ),
    float_shares: Type.Optional(
      Type.Number({
        description:
          'Refers to floating stock is the number of public shares a company has available for trading on the open market',
        examples: [16513305231],
      }),
    ),
    avg_10_volume: Type.Optional(
      Type.Integer({ description: 'Refers to the average 10 days volume', examples: [72804757] }),
    ),
    avg_90_volume: Type.Optional(
      Type.Integer({ description: 'Refers to the average 90 days volume', examples: [77013078] }),
    ),
    shares_short: Type.Optional(
      Type.Integer({
        description: 'Refers to the number of shares that have been shorted',
        examples: [93105968],
      }),
    ),
    short_ratio: Type.Optional(
      Type.Number({ description: 'Refers to short ratio measure', examples: [1.19] }),
    ),
    short_percent_of_shares_outstanding: Type.Optional(
      Type.Number({
        description:
          'Refers to the number of shorted shares divided by the number of shares outstanding',
        examples: [0.0056],
      }),
    ),
    percent_held_by_insiders: Type.Optional(
      Type.Number({
        description: 'Refers to the percentage of shares held by the company insiders',
        examples: [0.00071000005],
      }),
    ),
    percent_held_by_institutions: Type.Optional(
      Type.Number({
        description: 'Refers to the percentage of shares held by the institutions',
        examples: [0.58474],
      }),
    ),
  },
  {
    ref: 'GetStatistics_200_response_statistics_stock_statistics',
    description: 'Stock statistics of the company',
  },
)

export type GetStatistics200ResponseStatisticsStockStatistics = Static<
  typeof GetStatistics200ResponseStatisticsStockStatisticsSchema
>

export const GetStatistics200ResponseStatisticsStockPriceSummarySchema = Type.Object(
  {
    fifty_two_week_low: Type.Optional(
      Type.Number({
        description: 'Refers to the lowest price at which stock traded during a year',
        examples: [103.1],
      }),
    ),
    fifty_two_week_high: Type.Optional(
      Type.Number({
        description: 'Refers to the highest price at which stock traded during a year',
        examples: [157.26],
      }),
    ),
    fifty_two_week_change: Type.Optional(
      Type.Number({
        description: 'Refers to the change between lowest and highest prices during a year',
        examples: [0.375625],
      }),
    ),
    beta: Type.Optional(
      Type.Number({
        description:
          'Refers to beta measure relative to the primary benchmark (index) of the country',
        examples: [1.201965],
      }),
    ),
    day_50_ma: Type.Optional(
      Type.Number({
        description: 'Refers to the 50-day simple moving average',
        examples: [148.96686],
      }),
    ),
    day_200_ma: Type.Optional(
      Type.Number({
        description: 'Refers to the 200-day simple moving average',
        examples: [134.42506],
      }),
    ),
  },
  {
    ref: 'GetStatistics_200_response_statistics_stock_price_summary',
    description: 'Stock price summary of the company',
  },
)

export type GetStatistics200ResponseStatisticsStockPriceSummary = Static<
  typeof GetStatistics200ResponseStatisticsStockPriceSummarySchema
>

export const GetStatistics200ResponseStatisticsDividendsAndSplitsSchema = Type.Object(
  {
    forward_annual_dividend_rate: Type.Optional(
      Type.Number({
        description:
          'Refers to the forward dividend yield estimation in the currency of instrument',
        examples: [0.88],
      }),
    ),
    forward_annual_dividend_yield: Type.Optional(
      Type.Number({
        description: 'Refers to the forward dividend yield percentage relative to stock price',
        examples: [0.0057],
      }),
    ),
    trailing_annual_dividend_rate: Type.Optional(
      Type.Number({
        description:
          'Refers to the trailing dividend yield rate in the currency of instrument over the last 12 months',
        examples: [0.835],
      }),
    ),
    trailing_annual_dividend_yield: Type.Optional(
      Type.Number({
        description: 'Refers to the trailing dividend yield percentage relative to stock price',
        examples: [0.0053832764],
      }),
    ),
    '5_year_average_dividend_yield': Type.Optional(
      Type.Number({
        description: 'Refers to the average 5 years dividend yield',
        examples: [1.27],
      }),
    ),
    payout_ratio: Type.Optional(
      Type.Number({
        description:
          'Refers to payout ratio, showing the proportion of earnings a company pays its shareholders in the form of dividends',
        examples: [0.16309999],
      }),
    ),
    dividend_frequency: Type.Optional(
      Type.String({
        description: 'Refers to how often a stock or fund pays dividends',
        examples: ['Quarterly'],
      }),
    ),
    dividend_date: Type.Optional(
      Type.String({
        description: 'Refers to the last dividend payout date',
        examples: ['2021-08-12'],
      }),
    ),
    ex_dividend_date: Type.Optional(
      Type.String({
        description: 'Refers to the last ex-dividend payout date',
        examples: ['2021-08-06'],
      }),
    ),
    last_split_factor: Type.Optional(
      Type.String({
        description: 'Specification of the last split event',
        examples: ['4-for-1 split'],
      }),
    ),
    last_split_date: Type.Optional(
      Type.String({ description: 'Refers for the last split date', examples: ['2020-08-31'] }),
    ),
  },
  {
    ref: 'GetStatistics_200_response_statistics_dividends_and_splits',
    description: 'Dividends and splits information of the company',
  },
)

export type GetStatistics200ResponseStatisticsDividendsAndSplits = Static<
  typeof GetStatistics200ResponseStatisticsDividendsAndSplitsSchema
>

export const GetStatistics200ResponseStatisticsSchema = Type.Object(
  {
    valuations_metrics: Type.Optional(GetStatistics200ResponseStatisticsValuationsMetricsSchema),
    financials: Type.Optional(GetStatistics200ResponseStatisticsFinancialsSchema),
    stock_statistics: Type.Optional(GetStatistics200ResponseStatisticsStockStatisticsSchema),
    stock_price_summary: Type.Optional(GetStatistics200ResponseStatisticsStockPriceSummarySchema),
    dividends_and_splits: Type.Optional(GetStatistics200ResponseStatisticsDividendsAndSplitsSchema),
  },
  { ref: 'GetStatistics_200_response_statistics', description: 'Statistics of the company' },
)

export type GetStatistics200ResponseStatistics = Static<
  typeof GetStatistics200ResponseStatisticsSchema
>

export const GetStatistics200ResponseSchema = Type.Object(
  {
    meta: GetStatistics200ResponseMetaSchema,
    statistics: GetStatistics200ResponseStatisticsSchema,
  },
  { ref: 'GetStatistics_200_response' },
)

export type GetStatistics200Response = Static<typeof GetStatistics200ResponseSchema>

export const GetTimeSeriesStdDev200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['STDDEV - Standard Deviation'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
    time_period: Type.Integer({
      description: 'The time period used for calculation in the indicator',
      examples: [9],
    }),
    sd: Type.Number({
      description: 'The standard deviation applied in the calculation',
      examples: [2],
    }),
  },
  {
    ref: 'GetTimeSeriesStdDev_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesStdDev200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesStdDev200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesStdDev200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesStdDev200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesStdDev_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesStdDev200ResponseMeta = Static<
  typeof GetTimeSeriesStdDev200ResponseMetaSchema
>

export const GetTimeSeriesStdDev200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    stddev: Type.String({ description: 'Standard Deviation value', examples: ['0.86613'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesStdDev_200_response_values_inner' },
)

export type GetTimeSeriesStdDev200ResponseValuesInner = Static<
  typeof GetTimeSeriesStdDev200ResponseValuesInnerSchema
>

export const GetTimeSeriesStdDev200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesStdDev200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesStdDev200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesStdDev_200_response' },
)

export type GetTimeSeriesStdDev200Response = Static<typeof GetTimeSeriesStdDev200ResponseSchema>

export const GetTimeSeriesStoch200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['STOCH - Stochastic Oscillator'],
    }),
    fast_k_period: Type.Integer({
      description: 'The time period for the fast %K line in the Stochastic Oscillator',
      examples: [14],
    }),
    slow_k_period: Type.Integer({
      description: 'The time period for the slow %K line in the Stochastic Oscillator',
      examples: [1],
    }),
    slow_d_period: Type.Integer({
      description: 'The time period for the slow %D line in the Stochastic Oscillator',
      examples: [3],
    }),
    slow_kma_type: Type.String({
      description: 'The type of slow %K Moving Average used',
      examples: ['SMA'],
    }),
    slow_dma_type: Type.String({
      description: 'The type of slow Displaced Moving Average used',
      examples: ['SMA'],
    }),
  },
  {
    ref: 'GetTimeSeriesStoch_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesStoch200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesStoch200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesStoch200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesStoch200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesStoch_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesStoch200ResponseMeta = Static<
  typeof GetTimeSeriesStoch200ResponseMetaSchema
>

export const GetTimeSeriesStoch200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    slow_k: Type.String({ description: 'slow_k value', examples: ['11.35168'] }),
    slow_d: Type.String({ description: 'slow_d value', examples: ['7.5293'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesStoch_200_response_values_inner' },
)

export type GetTimeSeriesStoch200ResponseValuesInner = Static<
  typeof GetTimeSeriesStoch200ResponseValuesInnerSchema
>

export const GetTimeSeriesStoch200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesStoch200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesStoch200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesStoch_200_response' },
)

export type GetTimeSeriesStoch200Response = Static<typeof GetTimeSeriesStoch200ResponseSchema>

export const GetTimeSeriesStochF200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['STOCHF - Stochastic Fast'],
    }),
    fast_k_period: Type.Integer({
      description: 'The fast_k period used for calculation in the indicator',
      examples: [14],
    }),
    fast_d_period: Type.Integer({
      description: 'The fast_d period used for calculation in the indicator',
      examples: [3],
    }),
    fast_dma_type: Type.String({
      description: 'The type of fast Displaced Moving Average used',
      examples: ['SMA'],
    }),
  },
  {
    ref: 'GetTimeSeriesStochF_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesStochF200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesStochF200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesStochF200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesStochF200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesStochF_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesStochF200ResponseMeta = Static<
  typeof GetTimeSeriesStochF200ResponseMetaSchema
>

export const GetTimeSeriesStochF200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    fast_k: Type.String({ description: 'fast_k value', examples: ['11.35168'] }),
    fast_d: Type.String({ description: 'fast_d value', examples: ['7.5293'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesStochF_200_response_values_inner' },
)

export type GetTimeSeriesStochF200ResponseValuesInner = Static<
  typeof GetTimeSeriesStochF200ResponseValuesInnerSchema
>

export const GetTimeSeriesStochF200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesStochF200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesStochF200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesStochF_200_response' },
)

export type GetTimeSeriesStochF200Response = Static<typeof GetTimeSeriesStochF200ResponseSchema>

export const GetTimeSeriesStochRsi200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['STOCHRSI - Stochastic RSI'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
    rsi_length: Type.Integer({
      description: 'Length of period for calculating the RSI component',
      examples: [14],
    }),
    stoch_length: Type.Integer({
      description: 'Period length for computing the stochastic oscillator of the RSI',
      examples: [14],
    }),
    k_period: Type.Integer({ description: 'Period for smoothing the %K line', examples: [3] }),
    d_period: Type.Integer({
      description: 'Period for smoothing the %D line, which is a moving average of %K',
      examples: [3],
    }),
  },
  {
    ref: 'GetTimeSeriesStochRsi_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesStochRsi200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesStochRsi200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesStochRsi200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesStochRsi200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesStochRsi_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesStochRsi200ResponseMeta = Static<
  typeof GetTimeSeriesStochRsi200ResponseMetaSchema
>

export const GetTimeSeriesStochRsi200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    k: Type.String({ description: 'K value', examples: ['100.0'] }),
    d: Type.String({ description: 'D value', examples: ['33.33333'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesStochRsi_200_response_values_inner' },
)

export type GetTimeSeriesStochRsi200ResponseValuesInner = Static<
  typeof GetTimeSeriesStochRsi200ResponseValuesInnerSchema
>

export const GetTimeSeriesStochRsi200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesStochRsi200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesStochRsi200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesStochRsi_200_response' },
)

export type GetTimeSeriesStochRsi200Response = Static<typeof GetTimeSeriesStochRsi200ResponseSchema>

export const GetStocks200ResponseSchema = Type.Object(
  {
    count: Type.Integer({ description: 'Count', examples: [100] }),
    data: Type.Array(StocksResponseItemSchema, { description: 'List of stock instruments' }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetStocks_200_response' },
)

export type GetStocks200Response = Static<typeof GetStocks200ResponseSchema>

export const GetTimeSeriesSub200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['SUB - Arithmetic Subtraction'],
    }),
    series_type_1: Type.String({
      description: 'First price data type on which technical indicator is calculated',
      examples: ['open'],
    }),
    series_type_2: Type.String({
      description: 'Second price data type on which technical indicator is calculated',
      examples: ['close'],
    }),
  },
  {
    ref: 'GetTimeSeriesSub_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesSub200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesSub200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesSub200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesSub200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesSub_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesSub200ResponseMeta = Static<typeof GetTimeSeriesSub200ResponseMetaSchema>

export const GetTimeSeriesSub200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    sub: Type.String({ description: 'SUB value', examples: ['0.404'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesSub_200_response_values_inner' },
)

export type GetTimeSeriesSub200ResponseValuesInner = Static<
  typeof GetTimeSeriesSub200ResponseValuesInnerSchema
>

export const GetTimeSeriesSub200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesSub200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesSub200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesSub_200_response' },
)

export type GetTimeSeriesSub200Response = Static<typeof GetTimeSeriesSub200ResponseSchema>

export const GetTimeSeriesSum200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['SUM - Summation'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
    time_period: Type.Integer({
      description: 'The time period used for calculation in the indicator',
      examples: [9],
    }),
  },
  {
    ref: 'GetTimeSeriesSum_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesSum200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesSum200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesSum200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesSum200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesSum_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesSum200ResponseMeta = Static<typeof GetTimeSeriesSum200ResponseMetaSchema>

export const GetTimeSeriesSum200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    sum: Type.String({ description: 'Sum value', examples: ['1812.70842'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesSum_200_response_values_inner' },
)

export type GetTimeSeriesSum200ResponseValuesInner = Static<
  typeof GetTimeSeriesSum200ResponseValuesInnerSchema
>

export const GetTimeSeriesSum200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesSum200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesSum200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesSum_200_response' },
)

export type GetTimeSeriesSum200Response = Static<typeof GetTimeSeriesSum200ResponseSchema>

export const GetTimeSeriesSuperTrend200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['SUPERTREND - SuperTrend Indicator'],
    }),
    period: Type.Integer({
      description: 'The period used for calculation in the indicator',
      examples: [10],
    }),
    multiplier: Type.Integer({
      description: "The factor used to adjust the indicator's sensitivity",
      examples: [3],
    }),
  },
  {
    ref: 'GetTimeSeriesSuperTrend_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesSuperTrend200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesSuperTrend200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesSuperTrend200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({
      indicator: Type.Optional(GetTimeSeriesSuperTrend200ResponseMetaIndicatorSchema),
    }),
  ],
  {
    ref: 'GetTimeSeriesSuperTrend_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesSuperTrend200ResponseMeta = Static<
  typeof GetTimeSeriesSuperTrend200ResponseMetaSchema
>

export const GetTimeSeriesSuperTrend200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    supertrend: Type.String({ description: 'SuperTrend value', examples: ['201.56432'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesSuperTrend_200_response_values_inner' },
)

export type GetTimeSeriesSuperTrend200ResponseValuesInner = Static<
  typeof GetTimeSeriesSuperTrend200ResponseValuesInnerSchema
>

export const GetTimeSeriesSuperTrend200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesSuperTrend200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesSuperTrend200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesSuperTrend_200_response' },
)

export type GetTimeSeriesSuperTrend200Response = Static<
  typeof GetTimeSeriesSuperTrend200ResponseSchema
>

export const GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['SUPERTREND_HEIKINASHICANDLES - SuperTrendHeikinAshiCandles Indicator'],
    }),
    period: Type.Integer({
      description: 'The period used for calculation in the indicator',
      examples: [10],
    }),
    multiplier: Type.Integer({
      description: 'The multiplier used for calculation in the indicator',
      examples: [3],
    }),
  },
  {
    ref: 'GetTimeSeriesSuperTrendHeikinAshiCandles_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({
      indicator: Type.Optional(
        GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseMetaIndicatorSchema,
      ),
    }),
  ],
  {
    ref: 'GetTimeSeriesSuperTrendHeikinAshiCandles_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseMeta = Static<
  typeof GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseMetaSchema
>

export const GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    supertrend: Type.String({ description: 'SuperTrend value', examples: ['201.66713'] }),
    heikinhighs: Type.String({ description: 'Heikin-Ashi high values', examples: ['201.25599'] }),
    heikinopens: Type.String({ description: 'Heikin-Ashi open values', examples: ['200.9825'] }),
    heikincloses: Type.String({ description: 'Heikin-Ashi close values', examples: ['201.02449'] }),
    heikinlows: Type.String({ description: 'Heikin-Ashi low values', examples: ['200.85199'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesSuperTrendHeikinAshiCandles_200_response_values_inner' },
)

export type GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseValuesInner = Static<
  typeof GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseValuesInnerSchema
>

export const GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesSuperTrendHeikinAshiCandles_200_response' },
)

export type GetTimeSeriesSuperTrendHeikinAshiCandles200Response = Static<
  typeof GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseSchema
>

export const GetSymbolSearch200ResponseSchema = Type.Object(
  {
    data: Type.Array(SymbolSearchResponseItemSchema, {
      description: 'List of symbols matching the search criteria',
    }),
    status: Type.String({ description: 'Status of the response', examples: ['ok'] }),
  },
  { ref: 'GetSymbolSearch_200_response' },
)

export type GetSymbolSearch200Response = Static<typeof GetSymbolSearch200ResponseSchema>

export const GetTimeSeriesT3ma200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['T3MA - Triple Exponential Moving Average'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
    time_period: Type.Integer({
      description: 'The time period used for calculation in the indicator',
      examples: [9],
    }),
    v_factor: Type.Number({
      description: "The factor used to adjust the indicator's volatility",
      examples: [0.7],
    }),
  },
  {
    ref: 'GetTimeSeriesT3ma_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesT3ma200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesT3ma200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesT3ma200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesT3ma200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesT3ma_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesT3ma200ResponseMeta = Static<typeof GetTimeSeriesT3ma200ResponseMetaSchema>

export const GetTimeSeriesT3ma200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    t3ma: Type.String({ description: 'T3MA value', examples: ['201.56277'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesT3ma_200_response_values_inner' },
)

export type GetTimeSeriesT3ma200ResponseValuesInner = Static<
  typeof GetTimeSeriesT3ma200ResponseValuesInnerSchema
>

export const GetTimeSeriesT3ma200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesT3ma200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesT3ma200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesT3ma_200_response' },
)

export type GetTimeSeriesT3ma200Response = Static<typeof GetTimeSeriesT3ma200ResponseSchema>

export const GetTaxInfo200ResponseMetaSchema = Type.Object(
  {
    symbol: Type.String({
      description: 'The ticker symbol of an instrument for which data was requested',
      examples: ['SKYQ'],
    }),
    name: Type.String({ description: 'The instrument name', examples: ['Sky Quarry Inc.'] }),
    exchange: Type.String({
      description: 'The exchange name where the instrument is traded',
      examples: ['NASDAQ'],
    }),
    mic_code: Type.String({
      description:
        'The Market Identifier Code (MIC) of the exchange where the instrument is traded',
      examples: ['XNCM'],
    }),
    country: Type.String({
      description: 'The instrument country name',
      examples: ['United States'],
    }),
  },
  { ref: 'GetTaxInfo_200_response_meta', description: 'Metadata about the requested instrument' },
)

export type GetTaxInfo200ResponseMeta = Static<typeof GetTaxInfo200ResponseMetaSchema>

export const GetTaxInfo200ResponseDataSchema = Type.Object(
  {
    tax_indicator: Type.String({
      description:
        'The instrument tax indicator, can be `null`, `us_1446f`, `spanish_ftt`, `uk_stamp_duty`, `hk_stamp_duty`, `french_ftt` or `italian_ftt`',
      examples: ['us_1446f'],
    }),
  },
  {
    ref: 'GetTaxInfo_200_response_data',
    description: 'Tax information data containing the tax indicator for the requested instrument',
  },
)

export type GetTaxInfo200ResponseData = Static<typeof GetTaxInfo200ResponseDataSchema>

export const GetTaxInfo200ResponseSchema = Type.Object(
  {
    meta: GetTaxInfo200ResponseMetaSchema,
    data: GetTaxInfo200ResponseDataSchema,
    status: Type.String({
      description: 'The status of the request, e.g., `ok`, `error`',
      examples: ['ok'],
    }),
  },
  { ref: 'GetTaxInfo_200_response' },
)

export type GetTaxInfo200Response = Static<typeof GetTaxInfo200ResponseSchema>

export const GetTechnicalIndicators200ResponseDataValueSchema = Type.Object(
  {
    enable: Type.Boolean({
      description:
        'If the indicator is tested, approved and is recommended for use returns <code>true</code>, otherwise returns <code>false</code>',
      examples: [true],
    }),
    full_name: Type.String({
      description: 'Full indicator name',
      examples: ['Moving Average Convergence Divergence'],
    }),
    description: Type.String({
      description: 'Brief description of the indicator',
      examples: ['Moving Average Convergence Divergence(MACD) is ...'],
    }),
    type: Type.String({
      description: 'Group to which indicator belongs to',
      examples: ['Momentum Indicators'],
    }),
    overlay: Type.Boolean({
      description:
        'If indicator should be plotted over price bars returns <code>true</code>, otherwise returns <code>false</code>',
      examples: [false],
    }),
    output_values: Type.Optional(TechnicalIndicatorsResponseMacdOutputValuesSchema),
    parameters: Type.Optional(TechnicalIndicatorsResponseMacdParametersSchema),
    tinting: Type.Optional(TechnicalIndicatorsResponseMacdTintingSchema),
  },
  { ref: 'GetTechnicalIndicators_200_response_data_value' },
)

export type GetTechnicalIndicators200ResponseDataValue = Static<
  typeof GetTechnicalIndicators200ResponseDataValueSchema
>

export const GetTechnicalIndicators200ResponseSchema = Type.Object(
  {
    data: Type.Record(Type.String(), GetTechnicalIndicators200ResponseDataValueSchema, {
      description: 'Map of technical indicators available at Twelve Data API',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTechnicalIndicators_200_response' },
)

export type GetTechnicalIndicators200Response = Static<
  typeof GetTechnicalIndicators200ResponseSchema
>

export const GetTimeSeriesTema200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['TEMA - Triple Exponential Moving Average'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
    time_period: Type.Integer({
      description: 'The time period used for calculation in the indicator',
      examples: [9],
    }),
  },
  {
    ref: 'GetTimeSeriesTema_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesTema200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesTema200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesTema200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesTema200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesTema_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesTema200ResponseMeta = Static<typeof GetTimeSeriesTema200ResponseMetaSchema>

export const GetTimeSeriesTema200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    tema: Type.String({ description: 'TEMA value', examples: ['200.83136'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesTema_200_response_values_inner' },
)

export type GetTimeSeriesTema200ResponseValuesInner = Static<
  typeof GetTimeSeriesTema200ResponseValuesInnerSchema
>

export const GetTimeSeriesTema200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesTema200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesTema200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesTema_200_response' },
)

export type GetTimeSeriesTema200Response = Static<typeof GetTimeSeriesTema200ResponseSchema>

export const GetTimeSeries200ResponseMetaSchema = Type.Object(
  {
    symbol: Type.String({
      description: 'The ticker symbol of an instrument for which data was requested.',
      examples: ['AAPL'],
    }),
    interval: Type.String({
      description: 'The time gap between consecutive data points.',
      examples: ['1min'],
    }),
    currency: Type.Optional(
      Type.String({ description: 'The currency of a traded instrument.', examples: ['USD'] }),
    ),
    exchange_timezone: Type.Optional(
      Type.String({
        description: 'The timezone of the exchange where the instrument is traded.',
        examples: ['America/New_York'],
      }),
    ),
    exchange: Type.Optional(
      Type.String({
        description: 'The exchange name where the instrument is traded.',
        examples: ['NASDAQ'],
      }),
    ),
    mic_code: Type.Optional(
      Type.String({
        description:
          'The Market Identifier Code (MIC) of the exchange where the instrument is traded.',
        examples: ['XNAS'],
      }),
    ),
    type: Type.String({
      description: 'The asset class to which the instrument belongs.',
      examples: ['Common Stock'],
    }),
  },
  {
    ref: 'GetTimeSeries_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeries200ResponseMeta = Static<typeof GetTimeSeries200ResponseMetaSchema>

export const GetTimeSeries200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeries200ResponseMetaSchema,
    values: Type.Array(TimeSeriesItemSchema, { description: 'List of time series data points' }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeries_200_response' },
)

export type GetTimeSeries200Response = Static<typeof GetTimeSeries200ResponseSchema>

export const GetTimeSeriesCross200ResponseSchema = Type.Object(
  {
    meta: CrossMetaSchema,
    values: Type.Array(TimeSeriesCrossItemSchema, {
      description: 'Array of time series data points',
    }),
  },
  { ref: 'GetTimeSeriesCross_200_response' },
)

export type GetTimeSeriesCross200Response = Static<typeof GetTimeSeriesCross200ResponseSchema>

export const GetTimeSeriesTRange200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['TRANGE - True Range'],
    }),
  },
  {
    ref: 'GetTimeSeriesTRange_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesTRange200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesTRange200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesTRange200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesTRange200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesTRange_200_response_meta',
    description: 'json object with request general information',
  },
)

export type GetTimeSeriesTRange200ResponseMeta = Static<
  typeof GetTimeSeriesTRange200ResponseMetaSchema
>

export const GetTimeSeriesTRange200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    trange: Type.String({ description: 'trange value', examples: ['0.404'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesTRange_200_response_values_inner' },
)

export type GetTimeSeriesTRange200ResponseValuesInner = Static<
  typeof GetTimeSeriesTRange200ResponseValuesInnerSchema
>

export const GetTimeSeriesTRange200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesTRange200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesTRange200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesTRange_200_response' },
)

export type GetTimeSeriesTRange200Response = Static<typeof GetTimeSeriesTRange200ResponseSchema>

export const GetTimeSeriesTrima200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['TRIMA - Triangular Moving Average'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
    time_period: Type.Integer({
      description: 'The time period used for calculation in the indicator',
      examples: [9],
    }),
  },
  {
    ref: 'GetTimeSeriesTrima_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesTrima200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesTrima200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesTrima200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesTrima200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesTrima_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesTrima200ResponseMeta = Static<
  typeof GetTimeSeriesTrima200ResponseMetaSchema
>

export const GetTimeSeriesTrima200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    trima: Type.String({ description: 'TRIMA value', examples: ['201.36415'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesTrima_200_response_values_inner' },
)

export type GetTimeSeriesTrima200ResponseValuesInner = Static<
  typeof GetTimeSeriesTrima200ResponseValuesInnerSchema
>

export const GetTimeSeriesTrima200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesTrima200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesTrima200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesTrima_200_response' },
)

export type GetTimeSeriesTrima200Response = Static<typeof GetTimeSeriesTrima200ResponseSchema>

export const GetTimeSeriesTsf200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['TSF - Time Series Forecast'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
    time_period: Type.Integer({
      description: 'The time period used for calculation in the indicator',
      examples: [9],
    }),
  },
  {
    ref: 'GetTimeSeriesTsf_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesTsf200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesTsf200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesTsf200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesTsf200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesTsf_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesTsf200ResponseMeta = Static<typeof GetTimeSeriesTsf200ResponseMetaSchema>

export const GetTimeSeriesTsf200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    tsf: Type.String({ description: 'TSF value', examples: ['200.63858'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesTsf_200_response_values_inner' },
)

export type GetTimeSeriesTsf200ResponseValuesInner = Static<
  typeof GetTimeSeriesTsf200ResponseValuesInnerSchema
>

export const GetTimeSeriesTsf200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesTsf200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesTsf200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesTsf_200_response' },
)

export type GetTimeSeriesTsf200Response = Static<typeof GetTimeSeriesTsf200ResponseSchema>

export const GetTimeSeriesTypPrice200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['TYPPRICE - Typical Price'],
    }),
  },
  {
    ref: 'GetTimeSeriesTypPrice_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesTypPrice200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesTypPrice200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesTypPrice200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesTypPrice200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesTypPrice_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesTypPrice200ResponseMeta = Static<
  typeof GetTimeSeriesTypPrice200ResponseMetaSchema
>

export const GetTimeSeriesTypPrice200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    typprice: Type.String({ description: 'typprice value', examples: ['201.05266'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesTypPrice_200_response_values_inner' },
)

export type GetTimeSeriesTypPrice200ResponseValuesInner = Static<
  typeof GetTimeSeriesTypPrice200ResponseValuesInnerSchema
>

export const GetTimeSeriesTypPrice200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesTypPrice200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesTypPrice200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesTypPrice_200_response' },
)

export type GetTimeSeriesTypPrice200Response = Static<typeof GetTimeSeriesTypPrice200ResponseSchema>

export const GetTimeSeriesUltOsc200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['ULTOSC - Ultimate Oscillator'],
    }),
    time_period_1: Type.Integer({
      description: 'The first time period used for calculation in the indicator',
      examples: [7],
    }),
    time_period_2: Type.Integer({
      description: 'The second time period used for calculation in the indicator',
      examples: [14],
    }),
    time_period_3: Type.Integer({
      description: 'The third time period used for calculation in the indicator',
      examples: [28],
    }),
  },
  {
    ref: 'GetTimeSeriesUltOsc_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesUltOsc200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesUltOsc200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesUltOsc200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesUltOsc200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesUltOsc_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesUltOsc200ResponseMeta = Static<
  typeof GetTimeSeriesUltOsc200ResponseMetaSchema
>

export const GetTimeSeriesUltOsc200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    ultosc: Type.String({ description: 'Ultimate Oscillator value', examples: ['25.17927'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesUltOsc_200_response_values_inner' },
)

export type GetTimeSeriesUltOsc200ResponseValuesInner = Static<
  typeof GetTimeSeriesUltOsc200ResponseValuesInnerSchema
>

export const GetTimeSeriesUltOsc200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesUltOsc200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesUltOsc200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesUltOsc_200_response' },
)

export type GetTimeSeriesUltOsc200Response = Static<typeof GetTimeSeriesUltOsc200ResponseSchema>

export const GetTimeSeriesVar200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['VAR - Variance'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
    time_period: Type.Integer({
      description: 'The time period used for calculation in the indicator',
      examples: [9],
    }),
  },
  {
    ref: 'GetTimeSeriesVar_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesVar200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesVar200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesVar200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesVar200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesVar_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesVar200ResponseMeta = Static<typeof GetTimeSeriesVar200ResponseMetaSchema>

export const GetTimeSeriesVar200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    var: Type.String({ description: 'VAR value', examples: ['0.18755'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesVar_200_response_values_inner' },
)

export type GetTimeSeriesVar200ResponseValuesInner = Static<
  typeof GetTimeSeriesVar200ResponseValuesInnerSchema
>

export const GetTimeSeriesVar200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesVar200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesVar200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesVar_200_response' },
)

export type GetTimeSeriesVar200Response = Static<typeof GetTimeSeriesVar200ResponseSchema>

export const GetTimeSeriesVwap200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['VWAP - Volume Weighted Average Price'],
    }),
    sd_time_period: Type.Optional(Type.Integer({ description: 'Standard deviation time period' })),
    sd: Type.Optional(Type.Number({ description: 'Standard deviation value' })),
  },
  {
    ref: 'GetTimeSeriesVwap_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesVwap200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesVwap200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesVwap200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesVwap200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesVwap_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesVwap200ResponseMeta = Static<typeof GetTimeSeriesVwap200ResponseMetaSchema>

export const GetTimeSeriesVwap200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    vwap_lower: Type.Optional(
      Type.String({ description: 'VWAP lower value', examples: ['201.05266'] }),
    ),
    vwap: Type.String({ description: 'VWAP value', examples: ['201.05266'] }),
    vwap_upper: Type.Optional(
      Type.String({ description: 'VWAP upper value', examples: ['201.05266'] }),
    ),
  },
  { ref: 'GetTimeSeriesVwap_200_response_values_inner' },
)

export type GetTimeSeriesVwap200ResponseValuesInner = Static<
  typeof GetTimeSeriesVwap200ResponseValuesInnerSchema
>

export const GetTimeSeriesVwap200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesVwap200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesVwap200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesVwap_200_response' },
)

export type GetTimeSeriesVwap200Response = Static<typeof GetTimeSeriesVwap200ResponseSchema>

export const GetTimeSeriesWclPrice200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['WCLPRICE - Weighted Close Price'],
    }),
  },
  {
    ref: 'GetTimeSeriesWclPrice_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesWclPrice200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesWclPrice200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesWclPrice200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesWclPrice200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesWclPrice_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesWclPrice200ResponseMeta = Static<
  typeof GetTimeSeriesWclPrice200ResponseMetaSchema
>

export const GetTimeSeriesWclPrice200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    wclprice: Type.String({ description: 'wclprice value', examples: ['201.052'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesWclPrice_200_response_values_inner' },
)

export type GetTimeSeriesWclPrice200ResponseValuesInner = Static<
  typeof GetTimeSeriesWclPrice200ResponseValuesInnerSchema
>

export const GetTimeSeriesWclPrice200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesWclPrice200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesWclPrice200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesWclPrice_200_response' },
)

export type GetTimeSeriesWclPrice200Response = Static<typeof GetTimeSeriesWclPrice200ResponseSchema>

export const GetTimeSeriesWillR200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['WILLR - Williams %R'],
    }),
    time_period: Type.Integer({
      description: 'The time period used for calculation in the indicator',
      examples: [9],
    }),
  },
  {
    ref: 'GetTimeSeriesWillR_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesWillR200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesWillR200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesWillR200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesWillR200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesWillR_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesWillR200ResponseMeta = Static<
  typeof GetTimeSeriesWillR200ResponseMetaSchema
>

export const GetTimeSeriesWillR200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    willr: Type.String({ description: 'Williams %R value', examples: ['-84.8916'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesWillR_200_response_values_inner' },
)

export type GetTimeSeriesWillR200ResponseValuesInner = Static<
  typeof GetTimeSeriesWillR200ResponseValuesInnerSchema
>

export const GetTimeSeriesWillR200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesWillR200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesWillR200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesWillR_200_response' },
)

export type GetTimeSeriesWillR200Response = Static<typeof GetTimeSeriesWillR200ResponseSchema>

export const GetTimeSeriesWma200ResponseMetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['WMA - Weighted Moving Average'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
    time_period: Type.Integer({
      description: 'The time period used for calculation in the indicator',
      examples: [9],
    }),
  },
  {
    ref: 'GetTimeSeriesWma_200_response_meta_indicator',
    description: 'Technical indicator information',
  },
)

export type GetTimeSeriesWma200ResponseMetaIndicator = Static<
  typeof GetTimeSeriesWma200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesWma200ResponseMetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(GetTimeSeriesWma200ResponseMetaIndicatorSchema) }),
  ],
  {
    ref: 'GetTimeSeriesWma_200_response_meta',
    description: 'Json object with request general information',
  },
)

export type GetTimeSeriesWma200ResponseMeta = Static<typeof GetTimeSeriesWma200ResponseMetaSchema>

export const GetTimeSeriesWma200ResponseValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
    wma: Type.String({ description: 'WMA value', examples: ['201.20579'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'GetTimeSeriesWma_200_response_values_inner' },
)

export type GetTimeSeriesWma200ResponseValuesInner = Static<
  typeof GetTimeSeriesWma200ResponseValuesInnerSchema
>

export const GetTimeSeriesWma200ResponseSchema = Type.Object(
  {
    meta: GetTimeSeriesWma200ResponseMetaSchema,
    values: Type.Array(GetTimeSeriesWma200ResponseValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'GetTimeSeriesWma_200_response' },
)

export type GetTimeSeriesWma200Response = Static<typeof GetTimeSeriesWma200ResponseSchema>

export const InlineObjectSchema = Type.Object(
  {
    data: Type.Array(GetAssetsResponseItemSchema, {
      description: 'List of assets with their details',
    }),
  },
  { ref: 'inline_object' },
)

export type InlineObject = Static<typeof InlineObjectSchema>

export const InlineObject1Schema = Type.Object(
  {
    count: Type.Integer({ description: 'Count', examples: [100] }),
    data: Type.Array(IndexSchema, { description: 'List of indices' }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'inline_object_1' },
)

export type InlineObject1 = Static<typeof InlineObject1Schema>

export const InlineObject2ExpensesSchema = Type.Object(
  {
    expense_ratio_gross: Type.Optional(Type.Number()),
    expense_ratio_net: Type.Optional(Type.Number()),
  },
  { ref: 'inline_object_2_expenses' },
)

export type InlineObject2Expenses = Static<typeof InlineObject2ExpensesSchema>

export const InlineObject2MinimumsSchema = Type.Object(
  {
    additional_investment: Type.Optional(Type.Integer()),
    additional_ira_investment: Type.Optional(Type.Object({})),
    initial_investment: Type.Optional(Type.Integer()),
    initial_ira_investment: Type.Optional(Type.Object({})),
  },
  { ref: 'inline_object_2_minimums' },
)

export type InlineObject2Minimums = Static<typeof InlineObject2MinimumsSchema>

export const InlineObject2PricingSchema = Type.Object(
  {
    '12_month_high': Type.Optional(Type.Number()),
    '12_month_low': Type.Optional(Type.Number()),
    last_month: Type.Optional(Type.Number()),
    nav: Type.Optional(Type.Number()),
  },
  { ref: 'inline_object_2_pricing' },
)

export type InlineObject2Pricing = Static<typeof InlineObject2PricingSchema>

export const InlineObject2Schema = Type.Object(
  {
    brokerages: Type.Optional(Type.Array(Type.String())),
    expenses: Type.Optional(InlineObject2ExpensesSchema),
    minimums: Type.Optional(InlineObject2MinimumsSchema),
    pricing: Type.Optional(InlineObject2PricingSchema),
  },
  { ref: 'inline_object_2' },
)

export type InlineObject2 = Static<typeof InlineObject2Schema>

export const InlineObject3Schema = Type.Object(
  {
    performance_rating: Type.Optional(Type.Integer()),
    return_rating: Type.Optional(Type.Integer()),
    risk_rating: Type.Optional(Type.Integer()),
  },
  { ref: 'inline_object_3' },
)

export type InlineObject3 = Static<typeof InlineObject3Schema>

export const InlineObject4Schema = Type.Object(
  {
    corporate_aum: Type.Optional(Type.Number()),
    corporate_esg_pillars: Type.Optional(Type.Record(Type.String(), Type.Number())),
    score: Type.Optional(Type.Integer()),
    sustainable_investment: Type.Optional(Type.Boolean()),
  },
  { ref: 'inline_object_4' },
)

export type InlineObject4 = Static<typeof InlineObject4Schema>

export const InlineObject5Schema = Type.Object(
  {
    calls: Type.Optional(Type.Array(OptionSideSchema)),
    puts: Type.Optional(Type.Array(OptionSideSchema)),
  },
  { ref: 'inline_object_5' },
)

export type InlineObject5 = Static<typeof InlineObject5Schema>

export const InlineObject6Schema = Type.Object(
  { dates: Type.Optional(Type.Array(Type.String())) },
  { ref: 'inline_object_6' },
)

export type InlineObject6 = Static<typeof InlineObject6Schema>

export const InlineObject7Schema = Type.Object(
  {
    data: Type.Array(StockExchangeSchema),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'inline_object_7' },
)

export type InlineObject7 = Static<typeof InlineObject7Schema>

export const InlineObject8MetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['ACOS - Arccosine'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['open'],
    }),
  },
  { ref: 'inline_object_8_meta_indicator', description: 'Technical indicator information' },
)

export type InlineObject8MetaIndicator = Static<typeof InlineObject8MetaIndicatorSchema>

export const InlineObject8MetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(InlineObject8MetaIndicatorSchema) }),
  ],
  { ref: 'inline_object_8_meta', description: 'Json object with request general information' },
)

export type InlineObject8Meta = Static<typeof InlineObject8MetaSchema>

export const InlineObject8ValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2025-05-30 02:08:00'],
    }),
    acos: Type.String({ description: 'ACOS value', examples: ['12.345'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'inline_object_8_values_inner' },
)

export type InlineObject8ValuesInner = Static<typeof InlineObject8ValuesInnerSchema>

export const InlineObject8Schema = Type.Object(
  {
    meta: InlineObject8MetaSchema,
    values: Type.Array(InlineObject8ValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'inline_object_8' },
)

export type InlineObject8 = Static<typeof InlineObject8Schema>

export const InlineObject9MetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['ASIN - Arcsine'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
  },
  { ref: 'inline_object_9_meta_indicator', description: 'Technical indicator information' },
)

export type InlineObject9MetaIndicator = Static<typeof InlineObject9MetaIndicatorSchema>

export const InlineObject9MetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(InlineObject9MetaIndicatorSchema) }),
  ],
  { ref: 'inline_object_9_meta', description: 'Json object with request general information' },
)

export type InlineObject9Meta = Static<typeof InlineObject9MetaSchema>

export const InlineObject9ValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2025-05-29 16:05:00'],
    }),
    asin: Type.String({ description: 'ASIN value', examples: ['12.345'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'inline_object_9_values_inner' },
)

export type InlineObject9ValuesInner = Static<typeof InlineObject9ValuesInnerSchema>

export const InlineObject9Schema = Type.Object(
  {
    meta: InlineObject9MetaSchema,
    values: Type.Array(InlineObject9ValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'inline_object_9' },
)

export type InlineObject9 = Static<typeof InlineObject9Schema>

export const InlineObject10MetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['ATAN - Arctan'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
  },
  { ref: 'inline_object_10_meta_indicator', description: 'Technical indicator information' },
)

export type InlineObject10MetaIndicator = Static<typeof InlineObject10MetaIndicatorSchema>

export const InlineObject10MetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(InlineObject10MetaIndicatorSchema) }),
  ],
  { ref: 'inline_object_10_meta', description: 'Json object with request general information' },
)

export type InlineObject10Meta = Static<typeof InlineObject10MetaSchema>

export const InlineObject10ValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2025-05-29 16:52:00'],
    }),
    atan: Type.String({ description: 'ATAN value', examples: ['1.57079'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'inline_object_10_values_inner' },
)

export type InlineObject10ValuesInner = Static<typeof InlineObject10ValuesInnerSchema>

export const InlineObject10Schema = Type.Object(
  {
    meta: InlineObject10MetaSchema,
    values: Type.Array(InlineObject10ValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'inline_object_10' },
)

export type InlineObject10 = Static<typeof InlineObject10Schema>

export const InlineObject11MetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['COS - Cosine'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
  },
  { ref: 'inline_object_11_meta_indicator', description: 'Technical indicator information' },
)

export type InlineObject11MetaIndicator = Static<typeof InlineObject11MetaIndicatorSchema>

export const InlineObject11MetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(InlineObject11MetaIndicatorSchema) }),
  ],
  { ref: 'inline_object_11_meta', description: 'Json object with request general information' },
)

export type InlineObject11Meta = Static<typeof InlineObject11MetaSchema>

export const InlineObject11ValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2025-05-29 16:55:00'],
    }),
    cos: Type.String({ description: 'COS value', examples: ['-0.25043722'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'inline_object_11_values_inner' },
)

export type InlineObject11ValuesInner = Static<typeof InlineObject11ValuesInnerSchema>

export const InlineObject11Schema = Type.Object(
  {
    meta: InlineObject11MetaSchema,
    values: Type.Array(InlineObject11ValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'inline_object_11' },
)

export type InlineObject11 = Static<typeof InlineObject11Schema>

export const InlineObject12MetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['COSH - Hyperbolic Cosine'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
  },
  { ref: 'inline_object_12_meta_indicator', description: 'Technical indicator information' },
)

export type InlineObject12MetaIndicator = Static<typeof InlineObject12MetaIndicatorSchema>

export const InlineObject12MetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(InlineObject12MetaIndicatorSchema) }),
  ],
  { ref: 'inline_object_12_meta', description: 'Json object with request general information' },
)

export type InlineObject12Meta = Static<typeof InlineObject12MetaSchema>

export const InlineObject12ValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2025-05-29 17:01:00'],
    }),
    cosh: Type.String({ description: 'COSH value', examples: ['+Inf'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'inline_object_12_values_inner' },
)

export type InlineObject12ValuesInner = Static<typeof InlineObject12ValuesInnerSchema>

export const InlineObject12Schema = Type.Object(
  {
    meta: InlineObject12MetaSchema,
    values: Type.Array(InlineObject12ValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'inline_object_12' },
)

export type InlineObject12 = Static<typeof InlineObject12Schema>

export const InlineObject13MetaIndicatorSchema = Type.Object(
  {
    ma_type: Type.Optional(Type.String()),
    max_period: Type.Optional(Type.Integer()),
    min_period: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    periods: Type.Optional(Type.Array(Type.Integer())),
    series_type: Type.Optional(Type.String()),
  },
  { ref: 'inline_object_13_meta_indicator' },
)

export type InlineObject13MetaIndicator = Static<typeof InlineObject13MetaIndicatorSchema>

export const InlineObject13MetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(InlineObject13MetaIndicatorSchema) }),
  ],
  { ref: 'inline_object_13_meta' },
)

export type InlineObject13Meta = Static<typeof InlineObject13MetaSchema>

export const InlineObject13ValuesInnerSchema = Type.Object(
  {
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
    datetime: Type.Optional(Type.String()),
    mavp: Type.Optional(Type.String()),
  },
  { ref: 'inline_object_13_values_inner' },
)

export type InlineObject13ValuesInner = Static<typeof InlineObject13ValuesInnerSchema>

export const InlineObject13Schema = Type.Object(
  {
    meta: Type.Optional(InlineObject13MetaSchema),
    values: Type.Optional(Type.Array(InlineObject13ValuesInnerSchema)),
  },
  { ref: 'inline_object_13' },
)

export type InlineObject13 = Static<typeof InlineObject13Schema>

export const InlineObject14MetaIndicatorSchema = Type.Object(
  {
    name: Type.String({ description: 'Name of the technical indicator', examples: ['SIN - Sine'] }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
  },
  { ref: 'inline_object_14_meta_indicator', description: 'Technical indicator information' },
)

export type InlineObject14MetaIndicator = Static<typeof InlineObject14MetaIndicatorSchema>

export const InlineObject14MetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(InlineObject14MetaIndicatorSchema) }),
  ],
  { ref: 'inline_object_14_meta', description: 'Json object with request general information' },
)

export type InlineObject14Meta = Static<typeof InlineObject14MetaSchema>

export const InlineObject14ValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2025-05-29 17:05:00'],
    }),
    sin: Type.String({ description: 'SIN value', examples: ['-0.87641625'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'inline_object_14_values_inner' },
)

export type InlineObject14ValuesInner = Static<typeof InlineObject14ValuesInnerSchema>

export const InlineObject14Schema = Type.Object(
  {
    meta: InlineObject14MetaSchema,
    values: Type.Array(InlineObject14ValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'inline_object_14' },
)

export type InlineObject14 = Static<typeof InlineObject14Schema>

export const InlineObject15MetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['SINH - Hyperbolic Sine'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
  },
  { ref: 'inline_object_15_meta_indicator', description: 'Technical indicator information' },
)

export type InlineObject15MetaIndicator = Static<typeof InlineObject15MetaIndicatorSchema>

export const InlineObject15MetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(InlineObject15MetaIndicatorSchema) }),
  ],
  { ref: 'inline_object_15_meta', description: 'Json object with request general information' },
)

export type InlineObject15Meta = Static<typeof InlineObject15MetaSchema>

export const InlineObject15ValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2025-05-29 17:08:00'],
    }),
    sinh: Type.String({ description: 'SINH value', examples: ['+Inf'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'inline_object_15_values_inner' },
)

export type InlineObject15ValuesInner = Static<typeof InlineObject15ValuesInnerSchema>

export const InlineObject15Schema = Type.Object(
  {
    meta: InlineObject15MetaSchema,
    values: Type.Array(InlineObject15ValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'inline_object_15' },
)

export type InlineObject15 = Static<typeof InlineObject15Schema>

export const InlineObject16MetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['TAN - Tangent'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
  },
  { ref: 'inline_object_16_meta_indicator', description: 'Technical indicator information' },
)

export type InlineObject16MetaIndicator = Static<typeof InlineObject16MetaIndicatorSchema>

export const InlineObject16MetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(InlineObject16MetaIndicatorSchema) }),
  ],
  { ref: 'inline_object_16_meta', description: 'Json object with request general information' },
)

export type InlineObject16Meta = Static<typeof InlineObject16MetaSchema>

export const InlineObject16ValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2025-05-29 13:12:00'],
    }),
    tan: Type.String({ description: 'TAN value', examples: ['-1.29151'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'inline_object_16_values_inner' },
)

export type InlineObject16ValuesInner = Static<typeof InlineObject16ValuesInnerSchema>

export const InlineObject16Schema = Type.Object(
  {
    meta: InlineObject16MetaSchema,
    values: Type.Array(InlineObject16ValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'inline_object_16' },
)

export type InlineObject16 = Static<typeof InlineObject16Schema>

export const InlineObject17MetaIndicatorSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the technical indicator',
      examples: ['TANH - Hyperbolic Tangent'],
    }),
    series_type: Type.String({
      description: 'Price type on which technical indicator is calculated',
      examples: ['close'],
    }),
  },
  { ref: 'inline_object_17_meta_indicator', description: 'Technical indicator information' },
)

export type InlineObject17MetaIndicator = Static<typeof InlineObject17MetaIndicatorSchema>

export const InlineObject17MetaSchema = Type.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    Type.Object({ indicator: Type.Optional(InlineObject17MetaIndicatorSchema) }),
  ],
  { ref: 'inline_object_17_meta', description: 'Json object with request general information' },
)

export type InlineObject17Meta = Static<typeof InlineObject17MetaSchema>

export const InlineObject17ValuesInnerSchema = Type.Object(
  {
    datetime: Type.String({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2025-05-29 13:16:00'],
    }),
    tanh: Type.String({ description: 'TANH value', examples: ['1'] }),
    open: Type.Optional(
      Type.String({
        description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73500'],
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.86000'],
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.73000'],
      }),
    ),
    close: Type.Optional(
      Type.String({
        description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
        examples: ['148.85001'],
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        examples: ['624277'],
      }),
    ),
  },
  { ref: 'inline_object_17_values_inner' },
)

export type InlineObject17ValuesInner = Static<typeof InlineObject17ValuesInnerSchema>

export const InlineObject17Schema = Type.Object(
  {
    meta: InlineObject17MetaSchema,
    values: Type.Array(InlineObject17ValuesInnerSchema, {
      description: 'Array of time series data points',
    }),
    status: Type.String({ description: 'Response status', examples: ['ok'] }),
  },
  { ref: 'inline_object_17' },
)

export type InlineObject17 = Static<typeof InlineObject17Schema>

export const IntervalEnumSchema = Type.Union(
  [
    Type.Literal('1min'),
    Type.Literal('5min'),
    Type.Literal('15min'),
    Type.Literal('30min'),
    Type.Literal('45min'),
    Type.Literal('1h'),
    Type.Literal('2h'),
    Type.Literal('4h'),
    Type.Literal('8h'),
    Type.Literal('1day'),
    Type.Literal('1week'),
    Type.Literal('1month'),
  ],
  { ref: 'IntervalEnum' },
)

export type IntervalEnum = Static<typeof IntervalEnumSchema>

export const TypeEnumSchema = Type.Union(
  [
    Type.Literal('American Depositary Receipt'),
    Type.Literal('Bond'),
    Type.Literal('Bond Fund'),
    Type.Literal('Closed-end Fund'),
    Type.Literal('Common Stock'),
    Type.Literal('Depositary Receipt'),
    Type.Literal('Digital Currency'),
    Type.Literal('ETF'),
    Type.Literal('Exchange-Traded Note'),
    Type.Literal('Global Depositary Receipt'),
    Type.Literal('Limited Partnership'),
    Type.Literal('Mutual Fund'),
    Type.Literal('Physical Currency'),
    Type.Literal('Preferred Stock'),
    Type.Literal('REIT'),
    Type.Literal('Right'),
    Type.Literal('Structured Product'),
    Type.Literal('Trust'),
    Type.Literal('Unit'),
    Type.Literal('Warrant'),
  ],
  { ref: 'TypeEnum' },
)

export type TypeEnum = Static<typeof TypeEnumSchema>

export const OrderEnumSchema = Type.Optional(
  Type.Union([Type.Literal('asc'), Type.Literal('desc')], { ref: 'OrderEnum', default: 'desc' }),
)

export type OrderEnum = Static<typeof OrderEnumSchema>

export const FormatEnumSchema = Type.Optional(
  Type.Union([Type.Literal('JSON'), Type.Literal('CSV')], { ref: 'FormatEnum', default: 'JSON' }),
)

export type FormatEnum = Static<typeof FormatEnumSchema>

export const AdjustEnumSchema = Type.Optional(
  Type.Union(
    [Type.Literal('all'), Type.Literal('splits'), Type.Literal('dividends'), Type.Literal('none')],
    { ref: 'AdjustEnum', default: 'splits' },
  ),
)

export type AdjustEnum = Static<typeof AdjustEnumSchema>

export const SeriesTypeEnumSchema = Type.Optional(
  Type.Union(
    [
      Type.Literal('close'),
      Type.Literal('open'),
      Type.Literal('high'),
      Type.Literal('low'),
      Type.Literal('volume'),
    ],
    { ref: 'SeriesTypeEnum', default: 'open' },
  ),
)

export type SeriesTypeEnum = Static<typeof SeriesTypeEnumSchema>

export const RatingChangeEnumSchema = Type.Union(
  [
    Type.Literal('Maintains'),
    Type.Literal('Upgrade'),
    Type.Literal('Downgrade'),
    Type.Literal('Initiates'),
    Type.Literal('Reiterates'),
  ],
  { ref: 'RatingChangeEnum' },
)

export type RatingChangeEnum = Static<typeof RatingChangeEnumSchema>

export const MaTypeEnumSchema = Type.Optional(
  Type.Union(
    [
      Type.Literal('SMA'),
      Type.Literal('EMA'),
      Type.Literal('WMA'),
      Type.Literal('DEMA'),
      Type.Literal('TEMA'),
      Type.Literal('TRIMA'),
      Type.Literal('KAMA'),
      Type.Literal('MAMA'),
      Type.Literal('T3MA'),
    ],
    { ref: 'MaTypeEnum', default: 'SMA' },
  ),
)

export type MaTypeEnum = Static<typeof MaTypeEnumSchema>

export const PeriodEnumSchema = Type.Optional(
  Type.Union([Type.Literal('annual'), Type.Literal('quarterly')], {
    ref: 'PeriodEnum',
    default: 'annual',
  }),
)

export type PeriodEnum = Static<typeof PeriodEnumSchema>

export const RangeEnumSchema = Type.Optional(
  Type.Union(
    [
      Type.Literal('last'),
      Type.Literal('next'),
      Type.Literal('1m'),
      Type.Literal('3m'),
      Type.Literal('6m'),
      Type.Literal('ytd'),
      Type.Literal('1y'),
      Type.Literal('2y'),
      Type.Literal('5y'),
      Type.Literal('full'),
    ],
    { ref: 'RangeEnum', default: 'last' },
  ),
)

export type RangeEnum = Static<typeof RangeEnumSchema>

export const PeriodEarningsEnumSchema = Type.Union([Type.Literal('latest'), Type.Literal('next')], {
  ref: 'PeriodEarningsEnum',
})

export type PeriodEarningsEnum = Static<typeof PeriodEarningsEnumSchema>

export const EndpointEnumSchema = Type.Union(
  [
    Type.Literal('price_target'),
    Type.Literal('recommendations'),
    Type.Literal('statistics'),
    Type.Literal('insider_transactions'),
    Type.Literal('profile'),
    Type.Literal('mutual_funds_world_summary'),
    Type.Literal('mutual_funds_world'),
    Type.Literal('institutional_holders'),
    Type.Literal('analyst_rating'),
    Type.Literal('income_statement'),
    Type.Literal('income_statement_quarterly'),
    Type.Literal('cash_flow'),
    Type.Literal('cash_flow_quarterly'),
    Type.Literal('balance_sheet'),
    Type.Literal('balance_sheet_quarterly'),
    Type.Literal('mutual_funds_list'),
    Type.Literal('mutual_funds_world_sustainability'),
    Type.Literal('mutual_funds_world_summary'),
    Type.Literal('mutual_funds_world_risk'),
    Type.Literal('mutual_funds_world_purchase_info'),
    Type.Literal('mutual_funds_world_composition'),
    Type.Literal('mutual_funds_world_performance'),
    Type.Literal('mutual_funds_world'),
    Type.Literal('etfs_list'),
    Type.Literal('etfs_world'),
    Type.Literal('etfs_world_summary'),
    Type.Literal('etfs_world_performance'),
    Type.Literal('etfs_world_risk'),
    Type.Literal('etfs_world_composition'),
    Type.Literal('dividends'),
    Type.Literal('splits'),
    Type.Literal('money_market_funds_world'),
  ],
  { ref: 'EndpointEnum' },
)

export type EndpointEnum = Static<typeof EndpointEnumSchema>

export const MarketEnumSchema = Type.Union(
  [
    Type.Literal('stocks'),
    Type.Literal('etf'),
    Type.Literal('mutual_funds'),
    Type.Literal('forex'),
    Type.Literal('crypto'),
  ],
  { ref: 'MarketEnum' },
)

export type MarketEnum = Static<typeof MarketEnumSchema>

export const DirectionEnumSchema = Type.Optional(
  Type.Union([Type.Literal('gainers'), Type.Literal('losers')], {
    ref: 'DirectionEnum',
    default: 'gainers',
  }),
)

export type DirectionEnum = Static<typeof DirectionEnumSchema>

export const FormatMoneyMarketFundsListEnumSchema = Type.Optional(
  Type.Union([Type.Literal('json'), Type.Literal('csv')], {
    ref: 'FormatMoneyMarketFundsListEnum',
    default: 'json',
  }),
)

export type FormatMoneyMarketFundsListEnum = Static<typeof FormatMoneyMarketFundsListEnumSchema>

export const SourceEnumSchema = Type.Union(
  [Type.Literal('ofac'), Type.Literal('uk'), Type.Literal('eu'), Type.Literal('au')],
  { ref: 'SourceEnum' },
)

export type SourceEnum = Static<typeof SourceEnumSchema>

export const RangeSplitsEnumSchema = Type.Optional(
  Type.Union(
    [
      Type.Literal('last'),
      Type.Literal('1m'),
      Type.Literal('3m'),
      Type.Literal('6m'),
      Type.Literal('ytd'),
      Type.Literal('1y'),
      Type.Literal('2y'),
      Type.Literal('5y'),
      Type.Literal('full'),
    ],
    { ref: 'RangeSplitsEnum', default: 'last' },
  ),
)

export type RangeSplitsEnum = Static<typeof RangeSplitsEnumSchema>

export const SeriesTypeStochrsiEnumSchema = Type.Optional(
  Type.Union(
    [Type.Literal('open'), Type.Literal('high'), Type.Literal('low'), Type.Literal('close')],
    { ref: 'SeriesTypeStochrsiEnum', default: 'close' },
  ),
)

export type SeriesTypeStochrsiEnum = Static<typeof SeriesTypeStochrsiEnumSchema>

export const AuthorizationHeaderSecurityScheme = {
  description: 'Enter the token with the `apikey ` prefix, e.g. "apikey abcde12345".',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}
export const QueryParameterSecurityScheme = { in: 'query', name: 'apikey', type: 'apiKey' }

export const ApiBadRequestErrorResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ApiBadRequestErrorResponseBodySchema)),
    },
  },
  description: '',
}
export const ApiForbiddenErrorResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ApiForbiddenErrorResponseBodySchema)),
    },
  },
  description: '',
}
export const ApiInternalServerErrorResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ApiInternalServerErrorResponseBodySchema)),
    },
  },
  description: '',
}
export const ApiNotFoundErrorResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ApiNotFoundErrorResponseBodySchema)),
    },
  },
  description: '',
}
export const ApiParameterTooLongErrorResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ApiParameterTooLongErrorResponseBodySchema)),
    },
  },
  description: '',
}
export const ApiTooManyRequestsErrorResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ApiTooManyRequestsErrorResponseBodySchema)),
    },
  },
  description: '',
}
export const ApiUnauthorizedErrorResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ApiUnauthorizedErrorResponseBodySchema)),
    },
  },
  description: '',
}
export const ApiUsageResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetApiUsage200ResponseSchema)) },
  },
  description: '',
}
export const BatchResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Advanced200ResponseSchema)) },
  },
  description: '',
}
export const BondsResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetBonds200ResponseSchema)) },
  },
  description: '',
}
export const CommoditiesResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetCommodities200ResponseSchema)) },
  },
  description: '',
}
export const CrossListingsResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetCrossListings200ResponseSchema)) },
  },
  description: '',
}
export const CryptocurrenciesResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetCryptocurrencies200ResponseSchema)),
    },
  },
  description: '',
}
export const CryptocurrencyExchangesResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetCryptocurrencyExchanges200ResponseSchema)),
    },
  },
  description: '',
}
export const CurrencyConversionResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetCurrencyConversion200ResponseSchema)),
    },
  },
  description: '',
}
export const ETFsFamilyResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetETFsFamily200ResponseSchema)) },
  },
  description: '',
}
export const ETFsListResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetETFsList200ResponseSchema)) },
  },
  description: '',
}
export const ETFsTypeResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetETFsType200ResponseSchema)) },
  },
  description: '',
}
export const EarliestTimestampResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetEarliestTimestamp200ResponseSchema)),
    },
  },
  description: '',
}
export const EarningsCalendarResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetEarningsCalendar200ResponseSchema)),
    },
  },
  description: '',
}
export const EarningsResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetEarnings200ResponseSchema)) },
  },
  description: '',
}
export const EodResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetEod200ResponseSchema)) },
  },
  description: '',
}
export const EtfResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetEtf200ResponseSchema)) },
  },
  description: '',
}
export const ExchangeRateResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetExchangeRate200ResponseSchema)) },
  },
  description: '',
}
export const ExchangeScheduleResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetExchangeSchedule200ResponseSchema)),
    },
  },
  description: '',
}
export const ExchangesResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetExchanges200ResponseSchema)) },
  },
  description: '',
}
export const ForexResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetForexPairs200ResponseSchema)) },
  },
  description: '',
}
export const FundsResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetFunds200ResponseSchema)) },
  },
  description: '',
}
export const GetAssetsResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(InlineObjectSchema)) } },
  description: '',
}
export const GetCountriesResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetCountries200ResponseSchema)) },
  },
  description: '',
}
export const GetInstrumentTypeResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetInstrumentType200ResponseSchema)),
    },
  },
  description: '',
}
export const IndicesResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(InlineObject1Schema)) } },
  description: '',
}
export const IntervalsResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetIntervals200ResponseSchema)) },
  },
  description: '',
}
export const MarketMoversResponseValueResponse = {
  content: {},
  description: '',
  headers: {
    volume: {
      description: 'The trading volume of the symbol today',
      schema: resolver(toStandardSchemaV1(Type.Integer({ examples: [108297] }))),
    },
    symbol: {
      description: 'The exchange symbol ticker',
      schema: resolver(toStandardSchemaV1(Type.String({ examples: ['BSET'] }))),
    },
    datetime: {
      description: 'The last updated datetime timestamp',
      schema: resolver(toStandardSchemaV1(Type.String({ examples: ['2023-10-01 12:00:00Z'] }))),
    },
    high: {
      description: 'The highest price for the symbol today',
      schema: resolver(toStandardSchemaV1(Type.Number({ examples: [18] }))),
    },
    mic_code: {
      description: 'Market identifier code (MIC) under ISO 10383 standard',
      schema: resolver(toStandardSchemaV1(Type.String({ examples: ['XNAS'] }))),
    },
    last: {
      description: 'The latest available price for the symbol today',
      schema: resolver(toStandardSchemaV1(Type.Number({ examples: [17.25] }))),
    },
    low: {
      description: 'The lowest price for the symbol today',
      schema: resolver(toStandardSchemaV1(Type.Number({ examples: [16.5] }))),
    },
    change: {
      description: 'The value of the change since the previous day',
      schema: resolver(toStandardSchemaV1(Type.Number({ examples: [3.31] }))),
    },
    name: {
      description: 'The official name of the instrument',
      schema: resolver(
        toStandardSchemaV1(Type.String({ examples: ['Bassett Furniture Industries Inc'] })),
      ),
    },
    exchange: {
      description: 'Exchange where instrument is traded',
      schema: resolver(toStandardSchemaV1(Type.String({ examples: ['NASDAQ'] }))),
    },
    percent_change: {
      description: 'The percentage change since the previous day',
      schema: resolver(toStandardSchemaV1(Type.Number({ examples: [23.74462] }))),
    },
  },
}
export const MarketStateResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Array(MarketStateResponseItemSchema))),
    },
  },
  description: '',
}
export const MoneyMarketFundsListResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetMoneyMarketFundsList200ResponseSchema)),
    },
  },
  description: '',
}
export const MoneyMarketFundsWorldResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetMoneyMarketFundsWorld200ResponseSchema)),
    },
  },
  description: '',
}
export const MutualFundsFamilyResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetMutualFundsFamily200ResponseSchema)),
    },
  },
  description: '',
}
export const MutualFundsListResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetMutualFundsList200ResponseSchema)),
    },
  },
  description: '',
}
export const MutualFundsTypeResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetMutualFundsType200ResponseSchema)),
    },
  },
  description: '',
}
export const PressReleasesListParametersResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(PressReleasesListParameters200ResponseSchema)),
    },
  },
  description: '',
}
export const PriceResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetPrice200ResponseSchema)) },
  },
  description: '',
}
export const QuoteResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetQuote200ResponseSchema)) },
  },
  description: '',
}
export const ResponseAnalystRatingsLightResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetAnalystRatingsLight200ResponseSchema)),
    },
  },
  description: '',
}
export const ResponseAnalystRatingsUsEquitiesResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetAnalystRatingsUsEquities200ResponseSchema)),
    },
  },
  description: '',
}
export const ResponseBalanceSheetResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetBalanceSheet200ResponseSchema)) },
  },
  description: '',
}
export const ResponseBalanceSheetConsolidatedResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetBalanceSheetConsolidated200ResponseSchema)),
    },
  },
  description: '',
}
export const ResponseCashFlowResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetCashFlow200ResponseSchema)) },
  },
  description: '',
}
export const ResponseCashFlowConsolidatedResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetCashFlowConsolidated200ResponseSchema)),
    },
  },
  description: '',
}
export const ResponseDirectHoldersResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetDirectHolders200ResponseSchema)) },
  },
  description: '',
}
export const ResponseDividendsResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetDividends200ResponseSchema)) },
  },
  description: '',
}
export const ResponseDividendsCalendarResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Array(DividendsCalendarItemSchema))),
    },
  },
  description: '',
}
export const ResponseETFsWorldResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetETFsWorld200ResponseSchema)) },
  },
  description: '',
}
export const ResponseETFsWorldCompositionResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetETFsWorldComposition200ResponseSchema)),
    },
  },
  description: '',
}
export const ResponseETFsWorldPerformanceResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetETFsWorldPerformance200ResponseSchema)),
    },
  },
  description: '',
}
export const ResponseETFsWorldPurchaseInfoResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(InlineObject2Schema)) } },
  description: '',
}
export const ResponseETFsWorldRatingsResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(InlineObject3Schema)) } },
  description: '',
}
export const ResponseETFsWorldRiskResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetETFsWorldRisk200ResponseSchema)) },
  },
  description: '',
}
export const ResponseETFsWorldSummaryResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetETFsWorldSummary200ResponseSchema)),
    },
  },
  description: '',
}
export const ResponseETFsWorldSustainabilityResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(InlineObject4Schema)) } },
  description: '',
}
export const ResponseEarningsEstimatesResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetEarningsEstimate200ResponseSchema)),
    },
  },
  description: '',
}
export const ResponseEdgarFilingsArchiveResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetEdgarFilingsArchive200ResponseSchema)),
    },
  },
  description: '',
}
export const ResponseEpsRevisionsResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetEpsRevisions200ResponseSchema)) },
  },
  description: '',
}
export const ResponseEpsTrendResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetEpsTrend200ResponseSchema)) },
  },
  description: '',
}
export const ResponseFundHoldersResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetFundHolders200ResponseSchema)) },
  },
  description: '',
}
export const ResponseGrowthEstimatesResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetGrowthEstimates200ResponseSchema)),
    },
  },
  description: '',
}
export const ResponseIncomeStatementResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetIncomeStatement200ResponseSchema)),
    },
  },
  description: '',
}
export const ResponseIncomeStatementConsolidatedResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetIncomeStatementConsolidated200ResponseSchema)),
    },
  },
  description: '',
}
export const ResponseInsiderTransactionsResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetInsiderTransactions200ResponseSchema)),
    },
  },
  description: '',
}
export const ResponseInstitutionalHoldersResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetInstitutionalHolders200ResponseSchema)),
    },
  },
  description: '',
}
export const ResponseIpoCalendarResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Record(Type.String(), Type.Array(GetIpoCalendar200ResponseValueInnerSchema)),
        ),
      ),
    },
  },
  description: '',
}
export const ResponseKeyExecutivesResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetKeyExecutives200ResponseSchema)) },
  },
  description: '',
}
export const ResponseLastChangesResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetLastChanges200ResponseSchema)) },
  },
  description: '',
}
export const ResponseLogoResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetLogo200ResponseSchema)) },
  },
  description: '',
}
export const ResponseMarketCapResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetMarketCap200ResponseSchema)) },
  },
  description: '',
}
export const ResponseMarketMoversResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(MarketMoversResponseBodySchema)) },
  },
  description: '',
}
export const ResponseMutualFundsWorldResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetMutualFundsWorld200ResponseSchema)),
    },
  },
  description: '',
}
export const ResponseMutualFundsWorldCompositionResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetMutualFundsWorldComposition200ResponseSchema)),
    },
  },
  description: '',
}
export const ResponseMutualFundsWorldPerformanceResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetMutualFundsWorldPerformance200ResponseSchema)),
    },
  },
  description: '',
}
export const ResponseMutualFundsWorldPurchaseInfoResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetMutualFundsWorldPurchaseInfo200ResponseSchema)),
    },
  },
  description: '',
}
export const ResponseMutualFundsWorldRatingsResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetMutualFundsWorldRatings200ResponseSchema)),
    },
  },
  description: '',
}
export const ResponseMutualFundsWorldRiskResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetMutualFundsWorldRisk200ResponseSchema)),
    },
  },
  description: '',
}
export const ResponseMutualFundsWorldSummaryResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetMutualFundsWorldSummary200ResponseSchema)),
    },
  },
  description: '',
}
export const ResponseMutualFundsWorldSustainabilityResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetMutualFundsWorldSustainability200ResponseSchema)),
    },
  },
  description: '',
}
export const ResponseOptionsChainResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(InlineObject5Schema)) } },
  description: '',
}
export const ResponseOptionsExpirationResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(InlineObject6Schema)) } },
  description: '',
}
export const ResponsePriceTargetResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetPriceTarget200ResponseSchema)) },
  },
  description: '',
}
export const ResponseProfileResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetProfile200ResponseSchema)) },
  },
  description: '',
}
export const ResponseRecommendationsResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetRecommendations200ResponseSchema)),
    },
  },
  description: '',
}
export const ResponseRevenueEstimateResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetRevenueEstimate200ResponseSchema)),
    },
  },
  description: '',
}
export const ResponseSourceSanctionedEntitiesResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetSourceSanctionedEntities200ResponseSchema)),
    },
  },
  description: '',
}
export const ResponseSplitsResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetSplits200ResponseSchema)) },
  },
  description: '',
}
export const ResponseSplitsCalendarResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Array(SplitsCalendarResponseItemSchema))),
    },
  },
  description: '',
}
export const ResponseStatisticsResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetStatistics200ResponseSchema)) },
  },
  description: '',
}
export const ResponseTaxInfoResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetTaxInfo200ResponseSchema)) },
  },
  description: '',
}
export const StockExchangesResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(InlineObject7Schema)) } },
  description: '',
}
export const StocksResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetStocks200ResponseSchema)) },
  },
  description: '',
}
export const SymbolSearchResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetSymbolSearch200ResponseSchema)) },
  },
  description: '',
}
export const TechnicalIndicatorsResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTechnicalIndicators200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesCrossResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesCross200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetTimeSeries200ResponseSchema)) },
  },
  description: '',
}
export const TimeSeriesResponseAcosResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(InlineObject8Schema)) } },
  description: '',
}
export const TimeSeriesResponseAdResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetTimeSeriesAd200ResponseSchema)) },
  },
  description: '',
}
export const TimeSeriesResponseAdOscResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesAdOsc200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseAddResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetTimeSeriesAdd200ResponseSchema)) },
  },
  description: '',
}
export const TimeSeriesResponseAdxResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetTimeSeriesAdx200ResponseSchema)) },
  },
  description: '',
}
export const TimeSeriesResponseAdxrResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesAdxr200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseApoResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetTimeSeriesApo200ResponseSchema)) },
  },
  description: '',
}
export const TimeSeriesResponseAroonResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesAroon200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseAroonOscResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesAroonOsc200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseAsinResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(InlineObject9Schema)) } },
  description: '',
}
export const TimeSeriesResponseAtanResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(InlineObject10Schema)) } },
  description: '',
}
export const TimeSeriesResponseAtrResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetTimeSeriesAtr200ResponseSchema)) },
  },
  description: '',
}
export const TimeSeriesResponseAvgResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetTimeSeriesAvg200ResponseSchema)) },
  },
  description: '',
}
export const TimeSeriesResponseAvgPriceResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesAvgPrice200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseBBandsResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesBBands200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseBetaResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesBeta200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseBopResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetTimeSeriesBop200ResponseSchema)) },
  },
  description: '',
}
export const TimeSeriesResponseCciResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetTimeSeriesCci200ResponseSchema)) },
  },
  description: '',
}
export const TimeSeriesResponseCeilResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesCeil200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseCmoResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetTimeSeriesCmo200ResponseSchema)) },
  },
  description: '',
}
export const TimeSeriesResponseCoppockResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesCoppock200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseCorrelResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesCorrel200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseCosResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(InlineObject11Schema)) } },
  description: '',
}
export const TimeSeriesResponseCoshResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(InlineObject12Schema)) } },
  description: '',
}
export const TimeSeriesResponseCrsiResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesCrsi200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseDemaResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesDema200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseDivResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetTimeSeriesDiv200ResponseSchema)) },
  },
  description: '',
}
export const TimeSeriesResponseDpoResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetTimeSeriesDpo200ResponseSchema)) },
  },
  description: '',
}
export const TimeSeriesResponseDxResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetTimeSeriesDx200ResponseSchema)) },
  },
  description: '',
}
export const TimeSeriesResponseEmaResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetTimeSeriesEma200ResponseSchema)) },
  },
  description: '',
}
export const TimeSeriesResponseExpResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetTimeSeriesExp200ResponseSchema)) },
  },
  description: '',
}
export const TimeSeriesResponseFloorResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesFloor200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseHeikinashiCandlesResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesHeikinashiCandles200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseHlc3Response = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesHlc3200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseHtDcPeriodResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesHtDcPeriod200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseHtDcPhaseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesHtDcPhase200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseHtPhasorResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesHtPhasor200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseHtSineResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesHtSine200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseHtTrendModeResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesHtTrendMode200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseHtTrendlineResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesHtTrendline200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseIchimokuResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesIchimoku200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseKamaResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesKama200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseKeltnerResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesKeltner200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseKstResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetTimeSeriesKst200ResponseSchema)) },
  },
  description: '',
}
export const TimeSeriesResponseLinearRegResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesLinearReg200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseLinearRegAngleResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesLinearRegAngle200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseLinearRegInterceptResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesLinearRegIntercept200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseLinearRegSlopeResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesLinearRegSlope200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseLnResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetTimeSeriesLn200ResponseSchema)) },
  },
  description: '',
}
export const TimeSeriesResponseLog10Response = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesLog10200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseMaResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetTimeSeriesMa200ResponseSchema)) },
  },
  description: '',
}
export const TimeSeriesResponseMaVpResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(InlineObject13Schema)) } },
  description: '',
}
export const TimeSeriesResponseMacdResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesMacd200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseMacdExtResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesMacdExt200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseMacdSlopeResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesMacdSlope200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseMamaResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesMama200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseMaxResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetTimeSeriesMax200ResponseSchema)) },
  },
  description: '',
}
export const TimeSeriesResponseMaxIndexResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesMaxIndex200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseMcGinleyDynamicResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesMcGinleyDynamic200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseMedPriceResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesMedPrice200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseMfiResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetTimeSeriesMfi200ResponseSchema)) },
  },
  description: '',
}
export const TimeSeriesResponseMidPointResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesMidPoint200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseMidPriceResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesMidPrice200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseMinResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetTimeSeriesMin200ResponseSchema)) },
  },
  description: '',
}
export const TimeSeriesResponseMinIndexResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesMinIndex200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseMinMaxResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesMinMax200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseMinMaxIndexResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesMinMaxIndex200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseMinusDIResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesMinusDI200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseMinusDMResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesMinusDM200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseMomResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetTimeSeriesMom200ResponseSchema)) },
  },
  description: '',
}
export const TimeSeriesResponseMultResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesMult200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseNatrResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesNatr200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseObvResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetTimeSeriesObv200ResponseSchema)) },
  },
  description: '',
}
export const TimeSeriesResponsePercentBResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesPercentB200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponsePivotPointsHLResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesPivotPointsHL200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponsePlusDIResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesPlusDI200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponsePlusDMResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesPlusDM200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponsePpoResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetTimeSeriesPpo200ResponseSchema)) },
  },
  description: '',
}
export const TimeSeriesResponseRocResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetTimeSeriesRoc200ResponseSchema)) },
  },
  description: '',
}
export const TimeSeriesResponseRocpResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesRocp200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseRocrResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesRocr200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseRocr100Response = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesRocr100200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseRsiResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetTimeSeriesRsi200ResponseSchema)) },
  },
  description: '',
}
export const TimeSeriesResponseRvolResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesRvol200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseSarResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetTimeSeriesSar200ResponseSchema)) },
  },
  description: '',
}
export const TimeSeriesResponseSarExtResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesSarExt200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseSinResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(InlineObject14Schema)) } },
  description: '',
}
export const TimeSeriesResponseSinhResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(InlineObject15Schema)) } },
  description: '',
}
export const TimeSeriesResponseSmaResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetTimeSeriesSma200ResponseSchema)) },
  },
  description: '',
}
export const TimeSeriesResponseSqrtResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesSqrt200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseStdDevResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesStdDev200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseStochResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesStoch200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseStochFResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesStochF200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseStochRsiResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesStochRsi200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseSubResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetTimeSeriesSub200ResponseSchema)) },
  },
  description: '',
}
export const TimeSeriesResponseSumResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetTimeSeriesSum200ResponseSchema)) },
  },
  description: '',
}
export const TimeSeriesResponseSuperTrendResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesSuperTrend200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseSuperTrendHeikinAshiCandlesResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseSchema),
      ),
    },
  },
  description: '',
}
export const TimeSeriesResponseT3maResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesT3ma200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseTRangeResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesTRange200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseTanResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(InlineObject16Schema)) } },
  description: '',
}
export const TimeSeriesResponseTanhResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(InlineObject17Schema)) } },
  description: '',
}
export const TimeSeriesResponseTemaResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesTema200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseTrimaResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesTrima200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseTsfResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetTimeSeriesTsf200ResponseSchema)) },
  },
  description: '',
}
export const TimeSeriesResponseTypPriceResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesTypPrice200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseUltOscResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesUltOsc200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseVarResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetTimeSeriesVar200ResponseSchema)) },
  },
  description: '',
}
export const TimeSeriesResponseVwapResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesVwap200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseWclPriceResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesWclPrice200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseWillRResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetTimeSeriesWillR200ResponseSchema)),
    },
  },
  description: '',
}
export const TimeSeriesResponseWmaResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetTimeSeriesWma200ResponseSchema)) },
  },
  description: '',
}
