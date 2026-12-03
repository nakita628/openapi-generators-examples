import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ApiBadRequestErrorResponseBodySchema = v.pipe(
  v.object({
    code: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Error code'),
      v.metadata({ examples: [400] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('Error message'),
      v.metadata({ examples: ['Invalid request'] }),
    ),
    status: v.pipe(v.string(), v.description('Error status'), v.metadata({ examples: ['error'] })),
  }),
  v.metadata({ ref: 'ApiBadRequestErrorResponseBody' }),
)

export type ApiBadRequestErrorResponseBody = v.InferOutput<
  typeof ApiBadRequestErrorResponseBodySchema
>

export const ApiForbiddenErrorResponseBodySchema = v.pipe(
  v.object({
    code: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Error code'),
      v.metadata({ examples: [403] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('Error message'),
      v.metadata({ examples: ['API key lacks permissions for the requested resource'] }),
    ),
    status: v.pipe(v.string(), v.description('Error status'), v.metadata({ examples: ['error'] })),
  }),
  v.metadata({ ref: 'ApiForbiddenErrorResponseBody' }),
)

export type ApiForbiddenErrorResponseBody = v.InferOutput<
  typeof ApiForbiddenErrorResponseBodySchema
>

export const ApiInternalServerErrorResponseBodySchema = v.pipe(
  v.object({
    code: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Error code'),
      v.metadata({ examples: [500] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('Error message'),
      v.metadata({ examples: ['Internal server error'] }),
    ),
    status: v.pipe(v.string(), v.description('Error status'), v.metadata({ examples: ['error'] })),
  }),
  v.metadata({ ref: 'ApiInternalServerErrorResponseBody' }),
)

export type ApiInternalServerErrorResponseBody = v.InferOutput<
  typeof ApiInternalServerErrorResponseBodySchema
>

export const ApiNotFoundErrorResponseBodySchema = v.pipe(
  v.object({
    code: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Error code'),
      v.metadata({ examples: [404] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('Error message'),
      v.metadata({ examples: ['symbol or figi parameter is missing or invalid'] }),
    ),
    status: v.pipe(v.string(), v.description('Error status'), v.metadata({ examples: ['error'] })),
  }),
  v.metadata({ ref: 'ApiNotFoundErrorResponseBody' }),
)

export type ApiNotFoundErrorResponseBody = v.InferOutput<typeof ApiNotFoundErrorResponseBodySchema>

export const ApiParameterTooLongErrorResponseBodySchema = v.pipe(
  v.object({
    code: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Error code'),
      v.metadata({ examples: [414] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('Error message'),
      v.metadata({ examples: ['Input parameter array exceeds the allowed length'] }),
    ),
    status: v.pipe(v.string(), v.description('Error status'), v.metadata({ examples: ['error'] })),
  }),
  v.metadata({ ref: 'ApiParameterTooLongErrorResponseBody' }),
)

export type ApiParameterTooLongErrorResponseBody = v.InferOutput<
  typeof ApiParameterTooLongErrorResponseBodySchema
>

export const ApiTooManyRequestsErrorResponseBodySchema = v.pipe(
  v.object({
    code: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Error code'),
      v.metadata({ examples: [429] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('Error message'),
      v.metadata({
        examples: [
          'You have run out of API credits for the current minute. 1000 API credits were used, with the current limit being 987. Wait for the next minute or consider upgrading your plan at https://twelvedata.com/pricing',
        ],
      }),
    ),
    status: v.pipe(v.string(), v.description('Error status'), v.metadata({ examples: ['error'] })),
  }),
  v.metadata({ ref: 'ApiTooManyRequestsErrorResponseBody' }),
)

export type ApiTooManyRequestsErrorResponseBody = v.InferOutput<
  typeof ApiTooManyRequestsErrorResponseBodySchema
>

export const ApiUnauthorizedErrorResponseBodySchema = v.pipe(
  v.object({
    code: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Error code'),
      v.metadata({ examples: [401] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('Error message'),
      v.metadata({ examples: ['apikey parameter is incorrect or not specified'] }),
    ),
    status: v.pipe(v.string(), v.description('Error status'), v.metadata({ examples: ['error'] })),
  }),
  v.metadata({ ref: 'ApiUnauthorizedErrorResponseBody' }),
)

export type ApiUnauthorizedErrorResponseBody = v.InferOutput<
  typeof ApiUnauthorizedErrorResponseBodySchema
>

export const AssetsInfoCurrentAssetsReceivablesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        total_receivables: v.pipe(
          v.number(),
          v.description('Total receivables'),
          v.metadata({ examples: [60985000000] }),
        ),
        accounts_receivable: v.pipe(
          v.number(),
          v.description('Accounts receivable'),
          v.metadata({ examples: [29508000000] }),
        ),
        gross_accounts_receivable: v.pipe(
          v.number(),
          v.description('Gross accounts receivable'),
          v.metadata({ examples: [29508000000] }),
        ),
        allowance_for_doubtful_accounts_receivable: v.pipe(
          v.number(),
          v.description('Allowance for doubtful accounts receivable'),
          v.metadata({ examples: [29508000000] }),
        ),
        receivables_adjustments_allowances: v.pipe(
          v.number(),
          v.description('Receivables adjustments allowances'),
          v.metadata({ examples: [29508000000] }),
        ),
        other_receivables: v.pipe(
          v.number(),
          v.description('Other receivables'),
          v.metadata({ examples: [31477000000] }),
        ),
        due_from_related_parties_current: v.pipe(
          v.number(),
          v.description('Due from related parties current'),
          v.metadata({ examples: [31477000000] }),
        ),
        taxes_receivable: v.pipe(
          v.number(),
          v.description('Taxes receivable'),
          v.metadata({ examples: [31477000000] }),
        ),
        accrued_interest_receivable: v.pipe(
          v.number(),
          v.description('Accrued interest receivable'),
          v.metadata({ examples: [31477000000] }),
        ),
        notes_receivable: v.pipe(
          v.number(),
          v.description('Notes receivable'),
          v.metadata({ examples: [31477000000] }),
        ),
        loans_receivable: v.pipe(
          v.number(),
          v.description('Loans receivable'),
          v.metadata({ examples: [31477000000] }),
        ),
      }),
    ),
    v.description('Receivables information'),
  ),
  v.metadata({ ref: 'AssetsInfo_current_assets_receivables' }),
)

export type AssetsInfoCurrentAssetsReceivables = v.InferOutput<
  typeof AssetsInfoCurrentAssetsReceivablesSchema
>

export const AssetsInfoCurrentAssetsInventorySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        total_inventory: v.pipe(
          v.number(),
          v.description('Total inventory'),
          v.metadata({ examples: [6331000000] }),
        ),
        inventories_adjustments_allowances: v.pipe(
          v.number(),
          v.description('Inventories adjustments allowances'),
          v.metadata({ examples: [6331000000] }),
        ),
        other_inventories: v.pipe(
          v.number(),
          v.description('Other inventories'),
          v.metadata({ examples: [6331000000] }),
        ),
        finished_goods: v.pipe(
          v.number(),
          v.description('Finished goods'),
          v.metadata({ examples: [6331000000] }),
        ),
        work_in_process: v.pipe(
          v.number(),
          v.description('Work in process'),
          v.metadata({ examples: [6331000000] }),
        ),
        raw_materials: v.pipe(
          v.number(),
          v.description('Raw materials'),
          v.metadata({ examples: [6331000000] }),
        ),
      }),
    ),
    v.description('Inventory information'),
  ),
  v.metadata({ ref: 'AssetsInfo_current_assets_inventory' }),
)

export type AssetsInfoCurrentAssetsInventory = v.InferOutput<
  typeof AssetsInfoCurrentAssetsInventorySchema
>

export const AssetsInfoCurrentAssetsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        total_current_assets: v.pipe(
          v.number(),
          v.description('Total current assets'),
          v.metadata({ examples: [143566000000] }),
        ),
        cash_cash_equivalents_and_short_term_investments: v.pipe(
          v.number(),
          v.description('Cash cash equivalents and short term investments'),
          v.metadata({ examples: [61555000000] }),
        ),
        cash_and_cash_equivalents: v.pipe(
          v.number(),
          v.description('Cash and cash equivalents'),
          v.metadata({ examples: [29965000000] }),
        ),
        cash_equivalents: v.pipe(
          v.number(),
          v.description('Cash equivalents'),
          v.metadata({ examples: [1606000000] }),
        ),
        cash_financial: v.pipe(
          v.number(),
          v.description('Cash financial'),
          v.metadata({ examples: [28359000000] }),
        ),
        other_short_term_investments: v.pipe(
          v.number(),
          v.description('Other short term investments'),
          v.metadata({ examples: [31590000000] }),
        ),
        restricted_cash: v.pipe(
          v.number(),
          v.description('Restricted cash'),
          v.metadata({ examples: [31590000000] }),
        ),
        receivables: AssetsInfoCurrentAssetsReceivablesSchema,
        inventory: AssetsInfoCurrentAssetsInventorySchema,
        prepaid_assets: v.pipe(
          v.number(),
          v.description('Prepaid assets'),
          v.metadata({ examples: [14695000000] }),
        ),
        current_deferred_assets: v.pipe(
          v.number(),
          v.description('Current deferred assets'),
          v.metadata({ examples: [14695000000] }),
        ),
        current_deferred_taxes_assets: v.pipe(
          v.number(),
          v.description('Current deferred taxes assets'),
          v.metadata({ examples: [14695000000] }),
        ),
        assets_held_for_sale_current: v.pipe(
          v.number(),
          v.description('Assets held for sale current'),
          v.metadata({ examples: [14695000000] }),
        ),
        hedging_assets_current: v.pipe(
          v.number(),
          v.description('Hedging assets current'),
          v.metadata({ examples: [14695000000] }),
        ),
        other_current_assets: v.pipe(
          v.number(),
          v.description('Other current assets'),
          v.metadata({ examples: [14695000000] }),
        ),
      }),
    ),
    v.description('Current assets information'),
  ),
  v.metadata({ ref: 'AssetsInfo_current_assets' }),
)

export type AssetsInfoCurrentAssets = v.InferOutput<typeof AssetsInfoCurrentAssetsSchema>

export const AssetsInfoNonCurrentAssetsGoodwillAndOtherIntangibleAssetsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        goodwill: v.pipe(
          v.number(),
          v.description('Goodwill'),
          v.metadata({ examples: [100544000000] }),
        ),
        other_intangible_assets: v.pipe(
          v.number(),
          v.description('Other intangible assets'),
          v.metadata({ examples: [100544000000] }),
        ),
        total_goodwill_and_intangible_assets: v.pipe(
          v.number(),
          v.description('Total goodwill and intangible assets'),
          v.metadata({ examples: [100544000000] }),
        ),
      }),
    ),
    v.description('Goodwill and other intangible assets information'),
  ),
  v.metadata({ ref: 'AssetsInfo_non_current_assets_goodwill_and_other_intangible_assets' }),
)

export type AssetsInfoNonCurrentAssetsGoodwillAndOtherIntangibleAssets = v.InferOutput<
  typeof AssetsInfoNonCurrentAssetsGoodwillAndOtherIntangibleAssetsSchema
>

export const AssetsInfoNonCurrentAssetsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        total_non_current_assets: v.pipe(
          v.number(),
          v.description('Total non current assets'),
          v.metadata({ examples: [209017000000] }),
        ),
        financial_assets: v.pipe(
          v.number(),
          v.description('Financial assets'),
          v.metadata({ examples: [209017000000] }),
        ),
        investments_and_advances: v.pipe(
          v.number(),
          v.description('Investments and advances'),
          v.metadata({ examples: [100544000000] }),
        ),
        other_investments: v.pipe(
          v.number(),
          v.description('Other investments'),
          v.metadata({ examples: [100544000000] }),
        ),
        investment_in_financial_assets: v.pipe(
          v.number(),
          v.description('Investment in financial assets'),
          v.metadata({ examples: [100544000000] }),
        ),
        held_to_maturity_securities: v.pipe(
          v.number(),
          v.description('Held to maturity securities'),
          v.metadata({ examples: [100544000000] }),
        ),
        available_for_sale_securities: v.pipe(
          v.number(),
          v.description('Available for sale securities'),
          v.metadata({ examples: [100544000000] }),
        ),
        financial_assets_designated_as_fair_value_through_profit_or_loss_total: v.pipe(
          v.number(),
          v.description('Financial assets designated as fair value through profit or loss total'),
          v.metadata({ examples: [100544000000] }),
        ),
        trading_securities: v.pipe(
          v.number(),
          v.description('Trading securities'),
          v.metadata({ examples: [100544000000] }),
        ),
        long_term_equity_investment: v.pipe(
          v.number(),
          v.description('Long term equity investment'),
          v.metadata({ examples: [100544000000] }),
        ),
        investments_in_joint_ventures_at_cost: v.pipe(
          v.number(),
          v.description('Investments in joint ventures at cost'),
          v.metadata({ examples: [100544000000] }),
        ),
        investments_in_other_ventures_under_equity_method: v.pipe(
          v.number(),
          v.description('Investments in other ventures under equity method'),
          v.metadata({ examples: [100544000000] }),
        ),
        investments_in_associates_at_cost: v.pipe(
          v.number(),
          v.description('Investments in associates at cost'),
          v.metadata({ examples: [100544000000] }),
        ),
        investments_in_subsidiaries_at_cost: v.pipe(
          v.number(),
          v.description('Investments in subsidiaries at cost'),
          v.metadata({ examples: [100544000000] }),
        ),
        investment_properties: v.pipe(
          v.number(),
          v.description('Investment properties'),
          v.metadata({ examples: [100544000000] }),
        ),
        goodwill_and_other_intangible_assets:
          AssetsInfoNonCurrentAssetsGoodwillAndOtherIntangibleAssetsSchema,
        net_ppe: v.pipe(
          v.number(),
          v.description('Net ppe'),
          v.metadata({ examples: [54376000000] }),
        ),
        gross_ppe: v.pipe(
          v.number(),
          v.description('Gross ppe'),
          v.metadata({ examples: [125260000000] }),
        ),
        accumulated_depreciation: v.pipe(
          v.number(),
          v.description('Accumulated depreciation'),
          v.metadata({ examples: [-70884000000] }),
        ),
        leases: v.pipe(
          v.number(),
          v.description('Leases'),
          v.metadata({ examples: [12839000000] }),
        ),
        construction_in_progress: v.pipe(
          v.number(),
          v.description('Construction in progress'),
          v.metadata({ examples: [12839000000] }),
        ),
        other_properties: v.pipe(
          v.number(),
          v.description('Other properties'),
          v.metadata({ examples: [10661000000] }),
        ),
        machinery_furniture_equipment: v.pipe(
          v.number(),
          v.description('Machinery furniture equipment'),
          v.metadata({ examples: [78314000000] }),
        ),
        buildings_and_improvements: v.pipe(
          v.number(),
          v.description('Buildings and improvements'),
          v.metadata({ examples: [12839000000] }),
        ),
        land_and_improvements: v.pipe(
          v.number(),
          v.description('Land and improvements'),
          v.metadata({ examples: [23446000000] }),
        ),
        properties: v.pipe(v.number(), v.description('Properties'), v.metadata({ examples: [0] })),
        non_current_accounts_receivable: v.pipe(
          v.number(),
          v.description('Non current accounts receivable'),
          v.metadata({ examples: [12839000000] }),
        ),
        non_current_note_receivables: v.pipe(
          v.number(),
          v.description('Non current note receivables'),
          v.metadata({ examples: [12839000000] }),
        ),
        due_from_related_parties_non_current: v.pipe(
          v.number(),
          v.description('Due from related parties non current'),
          v.metadata({ examples: [12839000000] }),
        ),
        non_current_prepaid_assets: v.pipe(
          v.number(),
          v.description('Non current prepaid assets'),
          v.metadata({ examples: [12839000000] }),
        ),
        non_current_deferred_assets: v.pipe(
          v.number(),
          v.description('Non current deferred assets'),
          v.metadata({ examples: [17852000000] }),
        ),
        non_current_deferred_taxes_assets: v.pipe(
          v.number(),
          v.description('Non current deferred taxes assets'),
          v.metadata({ examples: [17852000000] }),
        ),
        defined_pension_benefit: v.pipe(
          v.number(),
          v.description('Defined pension benefit'),
          v.metadata({ examples: [12839000000] }),
        ),
        other_non_current_assets: v.pipe(
          v.number(),
          v.description('Other non current assets'),
          v.metadata({ examples: [36245000000] }),
        ),
      }),
    ),
    v.description('Non-current assets information'),
  ),
  v.metadata({ ref: 'AssetsInfo_non_current_assets' }),
)

export type AssetsInfoNonCurrentAssets = v.InferOutput<typeof AssetsInfoNonCurrentAssetsSchema>

export const AssetsInfoLiabilitiesCurrentLiabilitiesPayablesAndAccruedExpensesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        total_payables_and_accrued_expenses: v.pipe(
          v.number(),
          v.description('Total payables and accrued expenses'),
          v.metadata({ examples: [71430000000] }),
        ),
        accounts_payable: v.pipe(
          v.number(),
          v.description('Accounts payable'),
          v.metadata({ examples: [62611000000] }),
        ),
        current_accrued_expenses: v.pipe(
          v.number(),
          v.description('Current accrued expenses'),
          v.metadata({ examples: [9822000000] }),
        ),
        interest_payable: v.pipe(
          v.number(),
          v.description('Interest payable'),
          v.metadata({ examples: [9822000000] }),
        ),
        payables: v.pipe(
          v.number(),
          v.description('Payables'),
          v.metadata({ examples: [71430000000] }),
        ),
        other_payable: v.pipe(
          v.number(),
          v.description('Other payable'),
          v.metadata({ examples: [9822000000] }),
        ),
        due_to_related_parties_current: v.pipe(
          v.number(),
          v.description('Due to related parties current'),
          v.metadata({ examples: [9822000000] }),
        ),
        dividends_payable: v.pipe(
          v.number(),
          v.description('Dividends payable'),
          v.metadata({ examples: [9822000000] }),
        ),
        total_tax_payable: v.pipe(
          v.number(),
          v.description('Total tax payable'),
          v.metadata({ examples: [8819000000] }),
        ),
        income_tax_payable: v.pipe(
          v.number(),
          v.description('Income tax payable'),
          v.metadata({ examples: [8819000000] }),
        ),
      }),
    ),
    v.description('Payables and accrued expenses information'),
  ),
  v.metadata({ ref: 'AssetsInfo_liabilities_current_liabilities_payables_and_accrued_expenses' }),
)

export type AssetsInfoLiabilitiesCurrentLiabilitiesPayablesAndAccruedExpenses = v.InferOutput<
  typeof AssetsInfoLiabilitiesCurrentLiabilitiesPayablesAndAccruedExpensesSchema
>

export const AssetsInfoLiabilitiesCurrentLiabilitiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        total_current_liabilities: v.pipe(
          v.number(),
          v.description('Total current liabilities'),
          v.metadata({ examples: [145308000000] }),
        ),
        current_debt_and_capital_lease_obligation: v.pipe(
          v.number(),
          v.description('Current debt and capital lease obligation'),
          v.metadata({ examples: [17382000000] }),
        ),
        current_debt: v.pipe(
          v.number(),
          v.description('Current debt'),
          v.metadata({ examples: [15807000000] }),
        ),
        current_capital_lease_obligation: v.pipe(
          v.number(),
          v.description('Current capital lease obligation'),
          v.metadata({ examples: [1575000000] }),
        ),
        other_current_borrowings: v.pipe(
          v.number(),
          v.description('Other current borrowings'),
          v.metadata({ examples: [9822000000] }),
        ),
        line_of_credit: v.pipe(
          v.number(),
          v.description('Line of credit'),
          v.metadata({ examples: [9822000000] }),
        ),
        commercial_paper: v.pipe(
          v.number(),
          v.description('Commercial paper'),
          v.metadata({ examples: [5985000000] }),
        ),
        current_notes_payable: v.pipe(
          v.number(),
          v.description('Current notes payable'),
          v.metadata({ examples: [9822000000] }),
        ),
        current_provisions: v.pipe(
          v.number(),
          v.description('Current provisions'),
          v.metadata({ examples: [9822000000] }),
        ),
        payables_and_accrued_expenses:
          AssetsInfoLiabilitiesCurrentLiabilitiesPayablesAndAccruedExpensesSchema,
        pension_and_other_post_retirement_benefit_plans_current: v.pipe(
          v.number(),
          v.description('Pension and other post retirement benefit plans current'),
          v.metadata({ examples: [8061000000] }),
        ),
        employee_benefits: v.pipe(
          v.number(),
          v.description('Employee benefits'),
          v.metadata({ examples: [8061000000] }),
        ),
        current_deferred_liabilities: v.pipe(
          v.number(),
          v.description('Current deferred liabilities'),
          v.metadata({ examples: [8061000000] }),
        ),
        current_deferred_revenue: v.pipe(
          v.number(),
          v.description('Current deferred revenue'),
          v.metadata({ examples: [8061000000] }),
        ),
        current_deferred_taxes_liabilities: v.pipe(
          v.number(),
          v.description('Current deferred taxes liabilities'),
          v.metadata({ examples: [8061000000] }),
        ),
        other_current_liabilities: v.pipe(
          v.number(),
          v.description('Other current liabilities'),
          v.metadata({ examples: [48435000000] }),
        ),
        liabilities_held_for_sale_non_current: v.pipe(
          v.number(),
          v.description('Liabilities held for sale non current'),
          v.metadata({ examples: [48435000000] }),
        ),
      }),
    ),
    v.description('Current liabilities information'),
  ),
  v.metadata({ ref: 'AssetsInfo_liabilities_current_liabilities' }),
)

export type AssetsInfoLiabilitiesCurrentLiabilities = v.InferOutput<
  typeof AssetsInfoLiabilitiesCurrentLiabilitiesSchema
>

export const AssetsInfoLiabilitiesNonCurrentLiabilitiesLongTermDebtAndCapitalLeaseObligationSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          total_long_term_debt_and_capital_lease_obligation: v.pipe(
            v.number(),
            v.description('Total long term debt and capital lease obligation'),
            v.metadata({ examples: [106548000000] }),
          ),
          long_term_debt: v.pipe(
            v.number(),
            v.description('Long term debt'),
            v.metadata({ examples: [95281000000] }),
          ),
          long_term_capital_lease_obligation: v.pipe(
            v.number(),
            v.description('Long term capital lease obligation'),
            v.metadata({ examples: [11267000000] }),
          ),
        }),
      ),
      v.description('Long term debt and capital lease obligation information'),
    ),
    v.metadata({
      ref: 'AssetsInfo_liabilities_non_current_liabilities_long_term_debt_and_capital_lease_obligation',
    }),
  )

export type AssetsInfoLiabilitiesNonCurrentLiabilitiesLongTermDebtAndCapitalLeaseObligation =
  v.InferOutput<
    typeof AssetsInfoLiabilitiesNonCurrentLiabilitiesLongTermDebtAndCapitalLeaseObligationSchema
  >

export const AssetsInfoLiabilitiesNonCurrentLiabilitiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        total_non_current_liabilities_net_minority_interest: v.pipe(
          v.number(),
          v.description('Total non current liabilities net minority interest'),
          v.metadata({ examples: [145129000000] }),
        ),
        long_term_debt_and_capital_lease_obligation:
          AssetsInfoLiabilitiesNonCurrentLiabilitiesLongTermDebtAndCapitalLeaseObligationSchema,
        long_term_provisions: v.pipe(
          v.number(),
          v.description('Long term provisions'),
          v.metadata({ examples: [15457000000] }),
        ),
        non_current_pension_and_other_postretirement_benefit_plans: v.pipe(
          v.number(),
          v.description('Non current pension and other postretirement benefit plans'),
          v.metadata({ examples: [15457000000] }),
        ),
        non_current_accrued_expenses: v.pipe(
          v.number(),
          v.description('Non current accrued expenses'),
          v.metadata({ examples: [15457000000] }),
        ),
        due_to_related_parties_non_current: v.pipe(
          v.number(),
          v.description('Due to related parties non current'),
          v.metadata({ examples: [15457000000] }),
        ),
        trade_and_other_payables_non_current: v.pipe(
          v.number(),
          v.description('Trade and other payables non current'),
          v.metadata({ examples: [15457000000] }),
        ),
        non_current_deferred_liabilities: v.pipe(
          v.number(),
          v.description('Non current deferred liabilities'),
          v.metadata({ examples: [15457000000] }),
        ),
        non_current_deferred_revenue: v.pipe(
          v.number(),
          v.description('Non current deferred revenue'),
          v.metadata({ examples: [15457000000] }),
        ),
        non_current_deferred_taxes_liabilities: v.pipe(
          v.number(),
          v.description('Non current deferred taxes liabilities'),
          v.metadata({ examples: [15457000000] }),
        ),
        other_non_current_liabilities: v.pipe(
          v.number(),
          v.description('Other non current liabilities'),
          v.metadata({ examples: [23124000000] }),
        ),
        preferred_securities_outside_stock_equity: v.pipe(
          v.number(),
          v.description('Preferred securities outside stock equity'),
          v.metadata({ examples: [15457000000] }),
        ),
        derivative_product_liabilities: v.pipe(
          v.number(),
          v.description('Derivative product liabilities'),
          v.metadata({ examples: [15457000000] }),
        ),
        capital_lease_obligations: v.pipe(
          v.number(),
          v.description('Capital lease obligations'),
          v.metadata({ examples: [12842000000] }),
        ),
        restricted_common_stock: v.pipe(
          v.number(),
          v.description('Restricted common stock'),
          v.metadata({ examples: [12842000000] }),
        ),
      }),
    ),
    v.description('Non-current liabilities information'),
  ),
  v.metadata({ ref: 'AssetsInfo_liabilities_non_current_liabilities' }),
)

export type AssetsInfoLiabilitiesNonCurrentLiabilities = v.InferOutput<
  typeof AssetsInfoLiabilitiesNonCurrentLiabilitiesSchema
>

export const EquityInfoCapitalStockSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        common_stock: v.pipe(
          v.number(),
          v.description('Common stock'),
          v.metadata({ examples: [73812000000] }),
        ),
        preferred_stock: v.pipe(
          v.number(),
          v.description('Preferred stock'),
          v.metadata({ examples: [73812000000] }),
        ),
        total_partnership_capital: v.pipe(
          v.number(),
          v.description('Total partnership capital'),
          v.metadata({ examples: [73812000000] }),
        ),
        general_partnership_capital: v.pipe(
          v.number(),
          v.description('General partnership capital'),
          v.metadata({ examples: [73812000000] }),
        ),
        limited_partnership_capital: v.pipe(
          v.number(),
          v.description('Limited partnership capital'),
          v.metadata({ examples: [73812000000] }),
        ),
        capital_stock: v.pipe(
          v.number(),
          v.description('Capital stock'),
          v.metadata({ examples: [73812000000] }),
        ),
        other_capital_stock: v.pipe(
          v.number(),
          v.description('Other capital stock'),
          v.metadata({ examples: [73812000000] }),
        ),
        additional_paid_in_capital: v.pipe(
          v.number(),
          v.description('Additional paid in capital'),
          v.metadata({ examples: [73812000000] }),
        ),
        retained_earnings: v.pipe(
          v.number(),
          v.description('Retained earnings'),
          v.metadata({ examples: [-214000000] }),
        ),
        treasury_stock: v.pipe(
          v.number(),
          v.description('Treasury stock'),
          v.metadata({ examples: [73812000000] }),
        ),
        treasury_shares_number: v.pipe(
          v.number(),
          v.description('Treasury shares number'),
          v.metadata({ examples: [0] }),
        ),
        ordinary_shares_number: v.pipe(
          v.number(),
          v.description('Ordinary shares number'),
          v.metadata({ examples: [15550061000] }),
        ),
        preferred_shares_number: v.pipe(
          v.number(),
          v.description('Preferred shares number'),
          v.metadata({ examples: [73812000000] }),
        ),
        share_issued: v.pipe(
          v.number(),
          v.description('Share issued'),
          v.metadata({ examples: [15550061000] }),
        ),
      }),
    ),
    v.description('Capital stock information'),
  ),
  v.metadata({ ref: 'EquityInfo_capital_stock' }),
)

export type EquityInfoCapitalStock = v.InferOutput<typeof EquityInfoCapitalStockSchema>

export const EquityInfoEquityAdjustmentsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gains_losses_not_affecting_retained_earnings: v.pipe(
          v.number(),
          v.description('Gains losses not affecting retained earnings'),
          v.metadata({ examples: [-11452000000] }),
        ),
        other_equity_adjustments: v.pipe(
          v.number(),
          v.description('Other equity adjustments'),
          v.metadata({ examples: [-11452000000] }),
        ),
        fixed_assets_revaluation_reserve: v.pipe(
          v.number(),
          v.description('Fixed assets revaluation reserve'),
          v.metadata({ examples: [11452000000] }),
        ),
        foreign_currency_translation_adjustments: v.pipe(
          v.number(),
          v.description('Foreign currency translation adjustments'),
          v.metadata({ examples: [11452000000] }),
        ),
        minimum_pension_liabilities: v.pipe(
          v.number(),
          v.description('Minimum pension liabilities'),
          v.metadata({ examples: [11452000000] }),
        ),
        unrealized_gain_loss: v.pipe(
          v.number(),
          v.description('Unrealized gain loss'),
          v.metadata({ examples: [11452000000] }),
        ),
      }),
    ),
    v.description('Equity adjustments information'),
  ),
  v.metadata({ ref: 'EquityInfo_equity_adjustments' }),
)

export type EquityInfoEquityAdjustments = v.InferOutput<typeof EquityInfoEquityAdjustmentsSchema>

export const EquityInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        total_equity_gross_minority_interest: v.pipe(
          v.number(),
          v.description('Total equity gross minority interest'),
          v.metadata({ examples: [62146000000] }),
        ),
        stockholders_equity: v.pipe(
          v.number(),
          v.description('Stockholders equity'),
          v.metadata({ examples: [62146000000] }),
        ),
        common_stock_equity: v.pipe(
          v.number(),
          v.description('Common stock equity'),
          v.metadata({ examples: [62146000000] }),
        ),
        preferred_stock_equity: v.pipe(
          v.number(),
          v.description('Preferred stock equity'),
          v.metadata({ examples: [62146000000] }),
        ),
        other_equity_interest: v.pipe(
          v.number(),
          v.description('Other equity interest'),
          v.metadata({ examples: [62146000000] }),
        ),
        minority_interest: v.pipe(
          v.number(),
          v.description('Minority interest'),
          v.metadata({ examples: [62146000000] }),
        ),
        total_capitalization: v.pipe(
          v.number(),
          v.description('Total capitalization'),
          v.metadata({ examples: [157427000000] }),
        ),
        net_tangible_assets: v.pipe(
          v.number(),
          v.description('Net tangible assets'),
          v.metadata({ examples: [62146000000] }),
        ),
        tangible_book_value: v.pipe(
          v.number(),
          v.description('Tangible book value'),
          v.metadata({ examples: [62146000000] }),
        ),
        invested_capital: v.pipe(
          v.number(),
          v.description('Invested capital'),
          v.metadata({ examples: [173234000000] }),
        ),
        working_capital: v.pipe(
          v.number(),
          v.description('Working capital'),
          v.metadata({ examples: [-1742000000] }),
        ),
        capital_stock: EquityInfoCapitalStockSchema,
        equity_adjustments: EquityInfoEquityAdjustmentsSchema,
        net_debt: v.pipe(
          v.number(),
          v.description('Net debt'),
          v.metadata({ examples: [81123000000] }),
        ),
        total_debt: v.pipe(
          v.number(),
          v.description('Total debt'),
          v.metadata({ examples: [123930000000] }),
        ),
      }),
    ),
    v.description('EquityInfo represents equity information'),
  ),
  v.metadata({ ref: 'EquityInfo' }),
)

export type EquityInfo = v.InferOutput<typeof EquityInfoSchema>

export const AssetsInfoLiabilitiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        total_liabilities_net_minority_interest: v.pipe(
          v.number(),
          v.description('Total liabilities net minority interest'),
          v.metadata({ examples: [290437000000] }),
        ),
        current_liabilities: AssetsInfoLiabilitiesCurrentLiabilitiesSchema,
        non_current_liabilities: AssetsInfoLiabilitiesNonCurrentLiabilitiesSchema,
        equity: EquityInfoSchema,
      }),
    ),
    v.description('Liabilities information'),
  ),
  v.metadata({ ref: 'AssetsInfo_liabilities' }),
)

export type AssetsInfoLiabilities = v.InferOutput<typeof AssetsInfoLiabilitiesSchema>

export const AssetsInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        total_assets: v.pipe(
          v.number(),
          v.description('Total assets'),
          v.metadata({ examples: [352583000000] }),
        ),
        current_assets: AssetsInfoCurrentAssetsSchema,
        non_current_assets: AssetsInfoNonCurrentAssetsSchema,
        liabilities: AssetsInfoLiabilitiesSchema,
      }),
    ),
    v.description('AssetsInfo represents assets information in the balance sheet'),
  ),
  v.metadata({ ref: 'AssetsInfo' }),
)

export type AssetsInfo = v.InferOutput<typeof AssetsInfoSchema>

export const BalanceSheetConsolidatedItemSchema = v.pipe(
  v.pipe(
    v.object({
      fiscal_date: v.pipe(
        v.string(),
        v.description('Date of fiscal period ending'),
        v.metadata({ examples: ['2023-09-30'] }),
      ),
      assets: v.optional(AssetsInfoSchema),
    }),
    v.description('Balance sheet for a specific fiscal date'),
  ),
  v.metadata({ ref: 'BalanceSheetConsolidatedItem' }),
)

export type BalanceSheetConsolidatedItem = v.InferOutput<typeof BalanceSheetConsolidatedItemSchema>

export const BondsResponseItemAccessSchema = v.pipe(
  v.pipe(
    v.object({
      global: v.pipe(
        v.string(),
        v.description('Level of access to the symbol'),
        v.metadata({ examples: ['Basic'] }),
      ),
      plan: v.pipe(
        v.string(),
        v.description('The individual plan name for the symbol'),
        v.metadata({ examples: ['Basic'] }),
      ),
      plan_business: v.pipe(
        v.string(),
        v.description('The business plan name for the symbol'),
        v.metadata({ examples: ['Basic'] }),
      ),
    }),
    v.description('Info on which plan symbol is available (displayed then `show_plan` is `true`)'),
  ),
  v.metadata({ ref: 'BondsResponseItemAccess' }),
)

export type BondsResponseItemAccess = v.InferOutput<typeof BondsResponseItemAccessSchema>

export const BondResponseItemSchema = v.pipe(
  v.pipe(
    v.object({
      symbol: v.pipe(v.string(), v.description('Bond symbol'), v.metadata({ examples: ['US2Y'] })),
      name: v.pipe(
        v.string(),
        v.description('Full name of the bond'),
        v.metadata({ examples: ['US Treasury Yield 2 Years'] }),
      ),
      country: v.pipe(
        v.string(),
        v.description('Country where the bond is located'),
        v.metadata({ examples: ['United States'] }),
      ),
      currency: v.pipe(
        v.string(),
        v.description('Currency of the bond according to the ISO 4217 standard'),
        v.metadata({ examples: ['USD'] }),
      ),
      exchange: v.pipe(
        v.string(),
        v.description('Exchange where the bond is traded'),
        v.metadata({ examples: ['NYSE'] }),
      ),
      mic_code: v.pipe(
        v.string(),
        v.description('Market identifier code (MIC) under ISO 10383 standard'),
        v.metadata({ examples: ['XNYS'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('Type of the bond'),
        v.metadata({ examples: ['Bond'] }),
      ),
      access: v.optional(BondsResponseItemAccessSchema),
    }),
    v.description('BondResponseItem represents details of a bond'),
  ),
  v.metadata({ ref: 'BondResponseItem' }),
)

export type BondResponseItem = v.InferOutput<typeof BondResponseItemSchema>

export const CashFlowDataCashFlowFromOperatingActivitiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        net_income_from_continuing_operations: v.pipe(
          v.number(),
          v.description('Net income from continuing operations'),
          v.metadata({ examples: [96995000000] }),
        ),
        operating_cash_flow: v.pipe(
          v.number(),
          v.description('Operating cash flow'),
          v.metadata({ examples: [110543000000] }),
        ),
        cash_flow_from_continuing_operating_activities: v.pipe(
          v.number(),
          v.description('Cash flow from continuing operating activities'),
          v.metadata({ examples: [110543000000] }),
        ),
        cash_from_discontinued_operating_activities: v.pipe(
          v.number(),
          v.description('Cash from discontinued operating activities'),
          v.metadata({ examples: [108488000000] }),
        ),
        cash_flow_from_discontinued_operation: v.pipe(
          v.number(),
          v.description('Cash flow from discontinued operation'),
          v.metadata({ examples: [108488000000] }),
        ),
        free_cash_flow: v.pipe(
          v.number(),
          v.description('Free cash flow'),
          v.metadata({ examples: [99584000000] }),
        ),
        cash_flows_from_used_in_operating_activities_direct: v.pipe(
          v.number(),
          v.description('Cash flows from used in operating activities direct'),
          v.metadata({ examples: [108488000000] }),
        ),
        taxes_refund_paid: v.pipe(
          v.number(),
          v.description('Taxes refund paid'),
          v.metadata({ examples: [108488000000] }),
        ),
        taxes_refund_paid_direct: v.pipe(
          v.number(),
          v.description('Taxes refund paid direct'),
          v.metadata({ examples: [108488000000] }),
        ),
        interest_received: v.pipe(
          v.number(),
          v.description('Interest received'),
          v.metadata({ examples: [108488000000] }),
        ),
        interest_received_direct: v.pipe(
          v.number(),
          v.description('Interest received direct'),
          v.metadata({ examples: [108488000000] }),
        ),
        interest_paid: v.pipe(
          v.number(),
          v.description('Interest paid'),
          v.metadata({ examples: [108488000000] }),
        ),
        interest_paid_direct: v.pipe(
          v.number(),
          v.description('Interest paid direct'),
          v.metadata({ examples: [108488000000] }),
        ),
        dividend_received: v.pipe(
          v.number(),
          v.description('Dividend received'),
          v.metadata({ examples: [108488000000] }),
        ),
        dividend_received_direct: v.pipe(
          v.number(),
          v.description('Dividend received direct'),
          v.metadata({ examples: [108488000000] }),
        ),
        dividend_paid: v.pipe(
          v.number(),
          v.description('Dividend paid'),
          v.metadata({ examples: [108488000000] }),
        ),
        dividend_paid_direct: v.pipe(
          v.number(),
          v.description('Dividend paid direct'),
          v.metadata({ examples: [108488000000] }),
        ),
        change_in_working_capital: v.pipe(
          v.number(),
          v.description('Change in working capital'),
          v.metadata({ examples: [-6577000000] }),
        ),
        change_in_other_working_capital: v.pipe(
          v.number(),
          v.description('Change in other working capital'),
          v.metadata({ examples: [108488000000] }),
        ),
        change_in_receivables: v.pipe(
          v.number(),
          v.description('Change in receivables'),
          v.metadata({ examples: [-417000000] }),
        ),
        changes_in_account_receivables: v.pipe(
          v.number(),
          v.description('Changes in account receivables'),
          v.metadata({ examples: [-1688000000] }),
        ),
        change_in_payables_and_accrued_expense: v.pipe(
          v.number(),
          v.description('Change in payables and accrued expense'),
          v.metadata({ examples: [-1889000000] }),
        ),
        change_in_accrued_expense: v.pipe(
          v.number(),
          v.description('Change in accrued expense'),
          v.metadata({ examples: [108488000000] }),
        ),
        change_in_payable: v.pipe(
          v.number(),
          v.description('Change in payable'),
          v.metadata({ examples: [-1889000000] }),
        ),
        change_in_dividend_payable: v.pipe(
          v.number(),
          v.description('Change in dividend payable'),
          v.metadata({ examples: [108488000000] }),
        ),
        change_in_account_payable: v.pipe(
          v.number(),
          v.description('Change in account payable'),
          v.metadata({ examples: [-1889000000] }),
        ),
        change_in_tax_payable: v.pipe(
          v.number(),
          v.description('Change in tax payable'),
          v.metadata({ examples: [108488000000] }),
        ),
        change_in_income_tax_payable: v.pipe(
          v.number(),
          v.description('Change in income tax payable'),
          v.metadata({ examples: [108488000000] }),
        ),
        change_in_interest_payable: v.pipe(
          v.number(),
          v.description('Change in interest payable'),
          v.metadata({ examples: [108488000000] }),
        ),
        change_in_other_current_liabilities: v.pipe(
          v.number(),
          v.description('Change in other current liabilities'),
          v.metadata({ examples: [3031000000] }),
        ),
        change_in_other_current_assets: v.pipe(
          v.number(),
          v.description('Change in other current assets'),
          v.metadata({ examples: [-5684000000] }),
        ),
        change_in_inventory: v.pipe(
          v.number(),
          v.description('Change in inventory'),
          v.metadata({ examples: [-1618000000] }),
        ),
        change_in_prepaid_assets: v.pipe(
          v.number(),
          v.description('Change in prepaid assets'),
          v.metadata({ examples: [108488000000] }),
        ),
        other_non_cash_items: v.pipe(
          v.number(),
          v.description('Other non cash items'),
          v.metadata({ examples: [-2227000000] }),
        ),
        excess_tax_benefit_from_stock_based_compensation: v.pipe(
          v.number(),
          v.description('Excess tax benefit from stock based compensation'),
          v.metadata({ examples: [108488000000] }),
        ),
        stock_based_compensation: v.pipe(
          v.number(),
          v.description('Stock based compensation'),
          v.metadata({ examples: [10833000000] }),
        ),
        unrealized_gain_loss_on_investment_securities: v.pipe(
          v.number(),
          v.description('Unrealized gain loss on investment securities'),
          v.metadata({ examples: [108488000000] }),
        ),
        provision_and_write_off_of_assets: v.pipe(
          v.number(),
          v.description('Provision and write off of assets'),
          v.metadata({ examples: [108488000000] }),
        ),
        asset_impairment_charge: v.pipe(
          v.number(),
          v.description('Asset impairment charge'),
          v.metadata({ examples: [108488000000] }),
        ),
        amortization_of_securities: v.pipe(
          v.number(),
          v.description('Amortization of securities'),
          v.metadata({ examples: [108488000000] }),
        ),
        deferred_tax: v.pipe(
          v.number(),
          v.description('Deferred tax'),
          v.metadata({ examples: [108488000000] }),
        ),
        deferred_income_tax: v.pipe(
          v.number(),
          v.description('Deferred income tax'),
          v.metadata({ examples: [108488000000] }),
        ),
        depreciation_amortization_depletion: v.pipe(
          v.number(),
          v.description('Depreciation amortization depletion'),
          v.metadata({ examples: [11519000000] }),
        ),
        depletion: v.pipe(
          v.number(),
          v.description('Depletion'),
          v.metadata({ examples: [108488000000] }),
        ),
        depreciation_and_amortization: v.pipe(
          v.number(),
          v.description('Depreciation and amortization'),
          v.metadata({ examples: [11519000000] }),
        ),
        amortization_cash_flow: v.pipe(
          v.number(),
          v.description('Amortization cash flow'),
          v.metadata({ examples: [108488000000] }),
        ),
        amortization_of_intangibles: v.pipe(
          v.number(),
          v.description('Amortization of intangibles'),
          v.metadata({ examples: [108488000000] }),
        ),
        depreciation: v.pipe(
          v.number(),
          v.description('Depreciation'),
          v.metadata({ examples: [108488000000] }),
        ),
        operating_gains_losses: v.pipe(
          v.number(),
          v.description('Operating gains losses'),
          v.metadata({ examples: [108488000000] }),
        ),
        pension_and_employee_benefit_expense: v.pipe(
          v.number(),
          v.description('Pension and employee benefit expense'),
          v.metadata({ examples: [108488000000] }),
        ),
        earnings_losses_from_equity_investments: v.pipe(
          v.number(),
          v.description('Earnings losses from equity investments'),
          v.metadata({ examples: [108488000000] }),
        ),
        gain_loss_on_investment_securities: v.pipe(
          v.number(),
          v.description('Gain loss on investment securities'),
          v.metadata({ examples: [108488000000] }),
        ),
        net_foreign_currency_exchange_gain_loss: v.pipe(
          v.number(),
          v.description('Net foreign currency exchange gain loss'),
          v.metadata({ examples: [108488000000] }),
        ),
        gain_loss_on_sale_of_ppe: v.pipe(
          v.number(),
          v.description('Gain loss on sale of ppe'),
          v.metadata({ examples: [108488000000] }),
        ),
        gain_loss_on_sale_of_business: v.pipe(
          v.number(),
          v.description('Gain loss on sale of business'),
          v.metadata({ examples: [108488000000] }),
        ),
      }),
    ),
    v.description('Cash flow from operating activities'),
  ),
  v.metadata({ ref: 'CashFlowData_cash_flow_from_operating_activities' }),
)

export type CashFlowDataCashFlowFromOperatingActivities = v.InferOutput<
  typeof CashFlowDataCashFlowFromOperatingActivitiesSchema
>

export const CashFlowDataCashFlowFromInvestingActivitiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        investing_cash_flow: v.pipe(
          v.number(),
          v.description('Investing cash flow'),
          v.metadata({ examples: [3705000000] }),
        ),
        cash_flow_from_continuing_investing_activities: v.pipe(
          v.number(),
          v.description('Cash flow from continuing investing activities'),
          v.metadata({ examples: [3705000000] }),
        ),
        cash_from_discontinued_investing_activities: v.pipe(
          v.number(),
          v.description('Cash from discontinued investing activities'),
          v.metadata({ examples: [108488000000] }),
        ),
        net_other_investing_changes: v.pipe(
          v.number(),
          v.description('Net other investing changes'),
          v.metadata({ examples: [-1337000000] }),
        ),
        interest_received_cfi: v.pipe(
          v.number(),
          v.description('Interest received cfi'),
          v.metadata({ examples: [108488000000] }),
        ),
        dividends_received_cfi: v.pipe(
          v.number(),
          v.description('Dividends received cfi'),
          v.metadata({ examples: [108488000000] }),
        ),
        net_investment_purchase_and_sale: v.pipe(
          v.number(),
          v.description('Net investment purchase and sale'),
          v.metadata({ examples: [16001000000] }),
        ),
        sale_of_investment: v.pipe(
          v.number(),
          v.description('Sale of investment'),
          v.metadata({ examples: [45514000000] }),
        ),
        purchase_of_investment: v.pipe(
          v.number(),
          v.description('Purchase of investment'),
          v.metadata({ examples: [-29513000000] }),
        ),
        net_investment_properties_purchase_and_sale: v.pipe(
          v.number(),
          v.description('Net investment properties purchase and sale'),
          v.metadata({ examples: [108488000000] }),
        ),
        sale_of_investment_properties: v.pipe(
          v.number(),
          v.description('Sale of investment properties'),
          v.metadata({ examples: [108488000000] }),
        ),
        purchase_of_investment_properties: v.pipe(
          v.number(),
          v.description('Purchase of investment properties'),
          v.metadata({ examples: [108488000000] }),
        ),
        net_business_purchase_and_sale: v.pipe(
          v.number(),
          v.description('Net business purchase and sale'),
          v.metadata({ examples: [108488000000] }),
        ),
        sale_of_business: v.pipe(
          v.number(),
          v.description('Sale of business'),
          v.metadata({ examples: [108488000000] }),
        ),
        purchase_of_business: v.pipe(
          v.number(),
          v.description('Purchase of business'),
          v.metadata({ examples: [108488000000] }),
        ),
        net_intangibles_purchase_and_sale: v.pipe(
          v.number(),
          v.description('Net intangibles purchase and sale'),
          v.metadata({ examples: [108488000000] }),
        ),
        sale_of_intangibles: v.pipe(
          v.number(),
          v.description('Sale of intangibles'),
          v.metadata({ examples: [108488000000] }),
        ),
        purchase_of_intangibles: v.pipe(
          v.number(),
          v.description('Purchase of intangibles'),
          v.metadata({ examples: [108488000000] }),
        ),
        net_ppe_purchase_and_sale: v.pipe(
          v.number(),
          v.description('Net ppe purchase and sale'),
          v.metadata({ examples: [-10959000000] }),
        ),
        sale_of_ppe: v.pipe(
          v.number(),
          v.description('Sale of ppe'),
          v.metadata({ examples: [108488000000] }),
        ),
        purchase_of_ppe: v.pipe(
          v.number(),
          v.description('Purchase of ppe'),
          v.metadata({ examples: [-10959000000] }),
        ),
        capital_expenditure_reported: v.pipe(
          v.number(),
          v.description('Capital expenditure reported'),
          v.metadata({ examples: [108488000000] }),
        ),
        capital_expenditure: v.pipe(
          v.number(),
          v.description('Capital expenditure'),
          v.metadata({ examples: [-10959000000] }),
        ),
      }),
    ),
    v.description('Cash flow from investing activities'),
  ),
  v.metadata({ ref: 'CashFlowData_cash_flow_from_investing_activities' }),
)

export type CashFlowDataCashFlowFromInvestingActivities = v.InferOutput<
  typeof CashFlowDataCashFlowFromInvestingActivitiesSchema
>

export const CashFlowDataCashFlowFromFinancingActivitiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        financing_cash_flow: v.pipe(
          v.number(),
          v.description('Financing cash flow'),
          v.metadata({ examples: [-108488000000] }),
        ),
        cash_flow_from_continuing_financing_activities: v.pipe(
          v.number(),
          v.description('Cash flow from continuing financing activities'),
          v.metadata({ examples: [-108488000000] }),
        ),
        cash_from_discontinued_financing_activities: v.pipe(
          v.number(),
          v.description('Cash from discontinued financing activities'),
          v.metadata({ examples: [108488000000] }),
        ),
        net_other_financing_charges: v.pipe(
          v.number(),
          v.description('Net other financing charges'),
          v.metadata({ examples: [-6012000000] }),
        ),
        interest_paid_cff: v.pipe(
          v.number(),
          v.description('Interest paid cff'),
          v.metadata({ examples: [108488000000] }),
        ),
        proceeds_from_stock_option_exercised: v.pipe(
          v.number(),
          v.description('Proceeds from stock option exercised'),
          v.metadata({ examples: [108488000000] }),
        ),
        cash_dividends_paid: v.pipe(
          v.number(),
          v.description('Cash dividends paid'),
          v.metadata({ examples: [-15025000000] }),
        ),
        preferred_stock_dividend_paid: v.pipe(
          v.number(),
          v.description('Preferred stock dividend paid'),
          v.metadata({ examples: [108488000000] }),
        ),
        common_stock_dividend_paid: v.pipe(
          v.number(),
          v.description('Common stock dividend paid'),
          v.metadata({ examples: [-15025000000] }),
        ),
        net_preferred_stock_issuance: v.pipe(
          v.number(),
          v.description('Net preferred stock issuance'),
          v.metadata({ examples: [108488000000] }),
        ),
        preferred_stock_payments: v.pipe(
          v.number(),
          v.description('Preferred stock payments'),
          v.metadata({ examples: [108488000000] }),
        ),
        preferred_stock_issuance: v.pipe(
          v.number(),
          v.description('Preferred stock issuance'),
          v.metadata({ examples: [108488000000] }),
        ),
        net_common_stock_issuance: v.pipe(
          v.number(),
          v.description('Net common stock issuance'),
          v.metadata({ examples: [-77550000000] }),
        ),
        common_stock_payments: v.pipe(
          v.number(),
          v.description('Common stock payments'),
          v.metadata({ examples: [-77550000000] }),
        ),
        common_stock_issuance: v.pipe(
          v.number(),
          v.description('Common stock issuance'),
          v.metadata({ examples: [108488000000] }),
        ),
        repurchase_of_capital_stock: v.pipe(
          v.number(),
          v.description('Repurchase of capital stock'),
          v.metadata({ examples: [-77550000000] }),
        ),
        net_issuance_payments_of_debt: v.pipe(
          v.number(),
          v.description('Net issuance payments of debt'),
          v.metadata({ examples: [-9901000000] }),
        ),
        net_short_term_debt_issuance: v.pipe(
          v.number(),
          v.description('Net short term debt issuance'),
          v.metadata({ examples: [-3978000000] }),
        ),
        short_term_debt_payments: v.pipe(
          v.number(),
          v.description('Short term debt payments'),
          v.metadata({ examples: [108488000000] }),
        ),
        short_term_debt_issuance: v.pipe(
          v.number(),
          v.description('Short term debt issuance'),
          v.metadata({ examples: [108488000000] }),
        ),
        net_long_term_debt_issuance: v.pipe(
          v.number(),
          v.description('Net long term debt issuance'),
          v.metadata({ examples: [-5923000000] }),
        ),
        long_term_debt_payments: v.pipe(
          v.number(),
          v.description('Long term debt payments'),
          v.metadata({ examples: [-11151000000] }),
        ),
        long_term_debt_issuance: v.pipe(
          v.number(),
          v.description('Long term debt issuance'),
          v.metadata({ examples: [5228000000] }),
        ),
        issuance_of_debt: v.pipe(
          v.number(),
          v.description('Issuance of debt'),
          v.metadata({ examples: [5228000000] }),
        ),
        repayment_of_debt: v.pipe(
          v.number(),
          v.description('Repayment of debt'),
          v.metadata({ examples: [-11151000000] }),
        ),
        issuance_of_capital_stock: v.pipe(
          v.number(),
          v.description('Issuance of capital stock'),
          v.metadata({ examples: [108488000000] }),
        ),
      }),
    ),
    v.description('Cash flow from financing activities'),
  ),
  v.metadata({ ref: 'CashFlowData_cash_flow_from_financing_activities' }),
)

export type CashFlowDataCashFlowFromFinancingActivities = v.InferOutput<
  typeof CashFlowDataCashFlowFromFinancingActivitiesSchema
>

export const CashFlowDataSupplementalDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        interest_paid_supplemental_data: v.pipe(
          v.number(),
          v.description('Interest paid supplemental data'),
          v.metadata({ examples: [3803000000] }),
        ),
        income_tax_paid_supplemental_data: v.pipe(
          v.number(),
          v.description('Income tax paid supplemental data'),
          v.metadata({ examples: [18679000000] }),
        ),
      }),
    ),
    v.description('Supplemental data'),
  ),
  v.metadata({ ref: 'CashFlowData_supplemental_data' }),
)

export type CashFlowDataSupplementalData = v.InferOutput<typeof CashFlowDataSupplementalDataSchema>

export const CashFlowDataForeignAndDomesticSalesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        foreign_sales: v.pipe(
          v.number(),
          v.description('Foreign sales'),
          v.metadata({ examples: [108488000000] }),
        ),
        domestic_sales: v.pipe(
          v.number(),
          v.description('Domestic sales'),
          v.metadata({ examples: [108488000000] }),
        ),
        adjusted_geography_segment_data: v.pipe(
          v.number(),
          v.description('Adjusted geography segment data'),
          v.metadata({ examples: [108488000000] }),
        ),
      }),
    ),
    v.description('Foreign and domestic sales'),
  ),
  v.metadata({ ref: 'CashFlowData_foreign_and_domestic_sales' }),
)

export type CashFlowDataForeignAndDomesticSales = v.InferOutput<
  typeof CashFlowDataForeignAndDomesticSalesSchema
>

export const CashFlowDataCashPositionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        beginning_cash_position: v.pipe(
          v.number(),
          v.description('Beginning cash position'),
          v.metadata({ examples: [24977000000] }),
        ),
        end_cash_position: v.pipe(
          v.number(),
          v.description('End cash position'),
          v.metadata({ examples: [30737000000] }),
        ),
        changes_in_cash: v.pipe(
          v.number(),
          v.description('Changes in cash'),
          v.metadata({ examples: [5760000000] }),
        ),
        other_cash_adjustment_outside_change_in_cash: v.pipe(
          v.number(),
          v.description('Other cash adjustment outside change in cash'),
          v.metadata({ examples: [108488000000] }),
        ),
        other_cash_adjustment_inside_change_in_cash: v.pipe(
          v.number(),
          v.description('Other cash adjustment inside change in cash'),
          v.metadata({ examples: [108488000000] }),
        ),
        effect_of_exchange_rate_changes: v.pipe(
          v.number(),
          v.description('Effect of exchange rate changes'),
          v.metadata({ examples: [108488000000] }),
        ),
      }),
    ),
    v.description('Cash position'),
  ),
  v.metadata({ ref: 'CashFlowData_cash_position' }),
)

export type CashFlowDataCashPosition = v.InferOutput<typeof CashFlowDataCashPositionSchema>

export const CashFlowDataDirectMethodCashFlowSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        classes_of_cash_receipts_from_operating_activities: v.pipe(
          v.number(),
          v.description('Classes of cash receipts from operating activities'),
          v.metadata({ examples: [108488000000] }),
        ),
        other_cash_receipts_from_operating_activities: v.pipe(
          v.number(),
          v.description('Other cash receipts from operating activities'),
          v.metadata({ examples: [108488000000] }),
        ),
        receipts_from_government_grants: v.pipe(
          v.number(),
          v.description('Receipts from government grants'),
          v.metadata({ examples: [108488000000] }),
        ),
        receipts_from_customers: v.pipe(
          v.number(),
          v.description('Receipts from customers'),
          v.metadata({ examples: [108488000000] }),
        ),
        classes_of_cash_payments: v.pipe(
          v.number(),
          v.description('Classes of cash payments'),
          v.metadata({ examples: [108488000000] }),
        ),
        other_cash_payments_from_operating_activities: v.pipe(
          v.number(),
          v.description('Other cash payments from operating activities'),
          v.metadata({ examples: [108488000000] }),
        ),
        payments_on_behalf_of_employees: v.pipe(
          v.number(),
          v.description('Payments on behalf of employees'),
          v.metadata({ examples: [108488000000] }),
        ),
        payments_to_suppliers_for_goods_and_services: v.pipe(
          v.number(),
          v.description('Payments to suppliers for goods and services'),
          v.metadata({ examples: [108488000000] }),
        ),
      }),
    ),
    v.description('Direct method cash flow'),
  ),
  v.metadata({ ref: 'CashFlowData_direct_method_cash_flow' }),
)

export type CashFlowDataDirectMethodCashFlow = v.InferOutput<
  typeof CashFlowDataDirectMethodCashFlowSchema
>

export const CashFlowDataSchema = v.pipe(
  v.pipe(
    v.object({
      fiscal_date: v.pipe(
        v.string(),
        v.description('Date of fiscal period ending'),
        v.metadata({ examples: ['2023-09-30'] }),
      ),
      year: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Year of the cash flow statement'),
          v.metadata({ examples: [2024] }),
        ),
      ),
      cash_flow_from_operating_activities: v.optional(
        CashFlowDataCashFlowFromOperatingActivitiesSchema,
      ),
      cash_flow_from_investing_activities: v.optional(
        CashFlowDataCashFlowFromInvestingActivitiesSchema,
      ),
      cash_flow_from_financing_activities: v.optional(
        CashFlowDataCashFlowFromFinancingActivitiesSchema,
      ),
      supplemental_data: v.optional(CashFlowDataSupplementalDataSchema),
      foreign_and_domestic_sales: v.optional(CashFlowDataForeignAndDomesticSalesSchema),
      cash_position: v.optional(CashFlowDataCashPositionSchema),
      direct_method_cash_flow: v.optional(CashFlowDataDirectMethodCashFlowSchema),
    }),
    v.description('CashFlowData represents cash flow data for a specific fiscal date'),
  ),
  v.metadata({ ref: 'CashFlowData' }),
)

export type CashFlowData = v.InferOutput<typeof CashFlowDataSchema>

export const CashFlowStructOperatingActivitiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        net_income: v.pipe(
          v.number(),
          v.description('Returns net income (NI). Calculated as sales minus cost of goods sold'),
          v.metadata({ examples: [34630000000] }),
        ),
        depreciation: v.pipe(
          v.number(),
          v.description('Represents depreciation and amortization measure'),
          v.metadata({ examples: [2697000000] }),
        ),
        deferred_taxes: v.pipe(
          v.number(),
          v.description(
            'Stands for taxes that are owed but are not due to be paid until a future date',
          ),
          v.metadata({ examples: [682000000] }),
        ),
        stock_based_compensation: v.pipe(
          v.number(),
          v.description(
            'Refers to share-based compensation as the way of paying employees, executives, and directors of a company with equity in the business',
          ),
          v.metadata({ examples: [2265000000] }),
        ),
        other_non_cash_items: v.pipe(
          v.number(),
          v.description('Represents other non-cash items'),
          v.metadata({ examples: [167000000] }),
        ),
        accounts_receivable: v.pipe(
          v.number(),
          v.description(
            'Represents the balance of money due to a firm for goods or services delivered or used but not yet paid for by customers',
          ),
          v.metadata({ examples: [-13746000000] }),
        ),
        accounts_payable: v.pipe(
          v.number(),
          v.description(
            'Refers to an account within the general ledger that represents an obligation to pay off a short-term debt to creditors or suppliers',
          ),
          v.metadata({ examples: [19813000000] }),
        ),
        other_assets_liabilities: v.pipe(
          v.number(),
          v.description(
            'Represents cumulative changes in inventory, other current assets, other current liabilities, and other working capital',
          ),
          v.metadata({ examples: [458000000] }),
        ),
        operating_cash_flow: v.pipe(
          v.number(),
          v.description(
            "Returns operating cash flow (OCF) measure representing a total amount of cash generated by company's normal business operations",
          ),
          v.metadata({ examples: [46966000000] }),
        ),
      }),
    ),
    v.description('Operating activities section'),
  ),
  v.metadata({ ref: 'CashFlowStruct_operating_activities' }),
)

export type CashFlowStructOperatingActivities = v.InferOutput<
  typeof CashFlowStructOperatingActivitiesSchema
>

export const CashFlowStructInvestingActivitiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        capital_expenditures: v.pipe(
          v.number(),
          v.description(
            'Capital expenditures (CapEx) are funds used by a company to acquire, upgrade, and maintain physical assets (PPE)',
          ),
          v.metadata({ examples: [-2803000000] }),
        ),
        net_intangibles: v.pipe(
          v.number(),
          v.description('Represents purchase of a not physical asset'),
          v.metadata({ examples: [0] }),
        ),
        net_acquisitions: v.pipe(
          v.number(),
          v.description('Refers to net amount of business purchase and sale'),
          v.metadata({ examples: [0] }),
        ),
        purchase_of_investments: v.pipe(
          v.number(),
          v.description(
            'Represents how much money has been used in making investments, including purchases of physical assets, investments in securities',
          ),
          v.metadata({ examples: [-34913000000] }),
        ),
        sale_of_investments: v.pipe(
          v.number(),
          v.description(
            'Represents how much money has been generated from the sale of securities or assets',
          ),
          v.metadata({ examples: [21984000000] }),
        ),
        other_investing_activity: v.pipe(
          v.number(),
          v.description('Represents other investing activity'),
          v.metadata({ examples: [-374000000] }),
        ),
        investing_cash_flow: v.pipe(
          v.number(),
          v.description('Returns total amount of cash flow used in investments'),
          v.metadata({ examples: [-16106000000] }),
        ),
      }),
    ),
    v.description('Investing activities section'),
  ),
  v.metadata({ ref: 'CashFlowStruct_investing_activities' }),
)

export type CashFlowStructInvestingActivities = v.InferOutput<
  typeof CashFlowStructInvestingActivitiesSchema
>

export const CashFlowStructFinancingActivitiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        long_term_debt_issuance: v.pipe(
          v.number(),
          v.description(
            'Refers to the issuance of any financial obligations that extend beyond a 12 months period',
          ),
          v.metadata({ examples: [0] }),
        ),
        long_term_debt_payments: v.pipe(
          v.number(),
          v.description(
            'Refers to the payments of any financial obligations that extend beyond a 12 months period',
          ),
          v.metadata({ examples: [0] }),
        ),
        short_term_debt_issuance: v.pipe(
          v.number(),
          v.description(
            'Refers to the issuance of any financial obligations that are expected to be paid off within a year',
          ),
          v.metadata({ examples: [-1000000000] }),
        ),
        common_stock_issuance: v.pipe(
          v.number(),
          v.description(
            'Represents a transaction whereby a company issues its own shares to the marketplace',
          ),
          v.metadata({ examples: [0] }),
        ),
        common_stock_repurchase: v.pipe(
          v.number(),
          v.description(
            'Represents a transaction whereby a company buys back its own shares from the marketplace',
          ),
          v.metadata({ examples: [-20478000000] }),
        ),
        common_dividends: v.pipe(
          v.number(),
          v.description(
            'Returns value of payment doled out by a company to its stockholders in the form of periodic distributions of cash',
          ),
          v.metadata({ examples: [-3732000000] }),
        ),
        other_financing_charges: v.pipe(
          v.number(),
          v.description('Represents other financing charges'),
          v.metadata({ examples: [-2949000000] }),
        ),
        financing_cash_flow: v.pipe(
          v.number(),
          v.description(
            'Returns cash flow from financing activities (CFF), which shows the net flows of cash that are used to fund the company',
          ),
          v.metadata({ examples: [-28159000000] }),
        ),
      }),
    ),
    v.description('Financing activities section'),
  ),
  v.metadata({ ref: 'CashFlowStruct_financing_activities' }),
)

export type CashFlowStructFinancingActivities = v.InferOutput<
  typeof CashFlowStructFinancingActivitiesSchema
>

export const CashFlowStructSchema = v.pipe(
  v.object({
    fiscal_date: v.pipe(
      v.string(),
      v.description('Date of fiscal period ending'),
      v.metadata({ examples: ['2021-12-31'] }),
    ),
    quarter: v.optional(
      v.pipe(
        v.string(),
        v.description('Fiscal quarter. Visible when `&period=quarterly`'),
        v.metadata({ examples: ['1'] }),
      ),
    ),
    year: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Fiscal year'),
        v.metadata({ examples: [2022] }),
      ),
    ),
    operating_activities: v.optional(CashFlowStructOperatingActivitiesSchema),
    investing_activities: v.optional(CashFlowStructInvestingActivitiesSchema),
    financing_activities: v.optional(CashFlowStructFinancingActivitiesSchema),
    end_cash_position: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Returns the amount of cash a company has when adding the change in cash and beginning cash balance for the current fiscal period',
        ),
        v.metadata({ examples: [38630000000] }),
      ),
    ),
    income_tax_paid: v.optional(
      v.pipe(
        v.number(),
        v.description('Refers to supplemental data about income tax paid'),
        v.metadata({ examples: [5235000000] }),
      ),
    ),
    interest_paid: v.optional(
      v.pipe(
        v.number(),
        v.description('Refers to supplemental data about interest paid'),
        v.metadata({ examples: [531000000] }),
      ),
    ),
    free_cash_flow: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Represents the cash a company generates after accounting for cash outflows to support operations and maintain its capital assets',
        ),
        v.metadata({ examples: [49769000000] }),
      ),
    ),
  }),
  v.metadata({ ref: 'CashFlowStruct' }),
)

export type CashFlowStruct = v.InferOutput<typeof CashFlowStructSchema>

export const CommoditiesResponseItemSchema = v.pipe(
  v.pipe(
    v.object({
      symbol: v.pipe(
        v.string(),
        v.description('Currency pair according to ISO 4217 standard codes with slash(/) delimiter'),
        v.metadata({ examples: ['XAU/USD'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Full name of the instrument'),
        v.metadata({ examples: ['Gold Spot'] }),
      ),
      category: v.pipe(
        v.string(),
        v.description('Category of commodity'),
        v.metadata({ examples: ['Precious Metal'] }),
      ),
      description: v.pipe(v.string(), v.description('Short description of the commodity')),
    }),
    v.description('CommoditiesResponseItem represents details of a commodity'),
  ),
  v.metadata({ ref: 'CommoditiesResponseItem' }),
)

export type CommoditiesResponseItem = v.InferOutput<typeof CommoditiesResponseItemSchema>

export const CountryResponseItemSchema = v.pipe(
  v.pipe(
    v.object({
      iso2: v.pipe(
        v.string(),
        v.description('Two-letter country code defined in ISO 3166'),
        v.metadata({ examples: ['US'] }),
      ),
      iso3: v.pipe(
        v.string(),
        v.description('Three-letter country code defined in ISO 3166'),
        v.metadata({ examples: ['USA'] }),
      ),
      numeric: v.pipe(
        v.string(),
        v.description('Numeric country code defined in ISO 3166'),
        v.metadata({ examples: ['840'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The full name of country'),
        v.metadata({ examples: ['United States'] }),
      ),
      official_name: v.pipe(
        v.string(),
        v.description('Official name of country'),
        v.metadata({ examples: ['United States of America'] }),
      ),
      capital: v.pipe(
        v.string(),
        v.description('Capital of country'),
        v.metadata({ examples: ['Washington D.C.'] }),
      ),
      currency: v.pipe(
        v.string(),
        v.description('Currency of country'),
        v.metadata({ examples: ['USD'] }),
      ),
    }),
    v.description('CountryResponseItem represents details of a country'),
  ),
  v.metadata({ ref: 'CountryResponseItem' }),
)

export type CountryResponseItem = v.InferOutput<typeof CountryResponseItemSchema>

export const CrossListingsItemSchema = v.pipe(
  v.pipe(
    v.object({
      symbol: v.pipe(
        v.string(),
        v.description('Ticker symbol of instrument'),
        v.metadata({ examples: ['NVDA'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of symbol'),
        v.metadata({ examples: ['NVIDIA Corp'] }),
      ),
      exchange: v.pipe(
        v.string(),
        v.description('Exchange where instrument is traded'),
        v.metadata({ examples: ['NASDAQ'] }),
      ),
      mic_code: v.pipe(
        v.string(),
        v.description('Market identifier code (MIC) under ISO 10383 standard'),
        v.metadata({ examples: ['XNGS'] }),
      ),
    }),
    v.description('Represents details of a cross listing'),
  ),
  v.metadata({ ref: 'CrossListingsItem' }),
)

export type CrossListingsItem = v.InferOutput<typeof CrossListingsItemSchema>

export const CrossListingsResultSchema = v.pipe(
  v.pipe(
    v.object({
      count: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of cross listings found'),
        v.metadata({ examples: [4] }),
      ),
      list: v.pipe(
        v.array(CrossListingsItemSchema),
        v.description('List of cross listings'),
        v.metadata({
          examples: [
            [
              { exchange: 'NASDAQ', mic_code: 'XNGS', name: 'NVIDIA Corporation', symbol: 'NVDA' },
              { exchange: 'VSE', mic_code: 'XWBO', name: 'NVIDIA Corporation', symbol: 'NVDA' },
              { exchange: 'BVS', mic_code: 'XSGO', name: 'NVIDIA Corporation', symbol: 'NVDACL' },
              { exchange: 'BVS', mic_code: 'XSGO', name: 'NVIDIA Corporation', symbol: 'NVDA' },
            ],
          ],
        }),
      ),
    }),
    v.description('Represents the result of cross listings'),
  ),
  v.metadata({ ref: 'CrossListingsResult' }),
)

export type CrossListingsResult = v.InferOutput<typeof CrossListingsResultSchema>

export const CrossMetaSchema = v.pipe(
  v.pipe(
    v.object({
      base_instrument: v.pipe(
        v.string(),
        v.description('Base instrument symbol'),
        v.metadata({ examples: ['JPY/USD'] }),
      ),
      base_currency: v.pipe(v.string(), v.description('Base currency')),
      base_exchange: v.pipe(
        v.string(),
        v.description('Base exchange'),
        v.metadata({ examples: ['PHYSICAL CURRENCY'] }),
      ),
      interval: v.pipe(
        v.string(),
        v.description('Interval between two consecutive points in time series'),
        v.metadata({ examples: ['1min'] }),
      ),
      quote_instrument: v.pipe(
        v.string(),
        v.description('Quote instrument symbol'),
        v.metadata({ examples: ['BTC/USD'] }),
      ),
      quote_currency: v.pipe(v.string(), v.description('Quote currency')),
      quote_exchange: v.pipe(
        v.string(),
        v.description('Quote exchange'),
        v.metadata({ examples: ['Coinbase Pro'] }),
      ),
    }),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'CrossMeta' }),
)

export type CrossMeta = v.InferOutput<typeof CrossMetaSchema>

export const CryptocurrencyExchangesResponseItemSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('Name of cryptocurrency exchange'),
      v.metadata({ examples: ['Binance'] }),
    ),
  }),
  v.metadata({ ref: 'CryptocurrencyExchangesResponseItem' }),
)

export type CryptocurrencyExchangesResponseItem = v.InferOutput<
  typeof CryptocurrencyExchangesResponseItemSchema
>

export const CryptocurrencyResponseItemSchema = v.pipe(
  v.pipe(
    v.object({
      symbol: v.pipe(
        v.string(),
        v.description('Cryptocurrency pair codes with slash(/) delimiter'),
        v.metadata({ examples: ['BTC/USD'] }),
      ),
      available_exchanges: v.pipe(
        v.array(v.string()),
        v.description('List of exchanges where the cryptocurrency is available'),
        v.metadata({
          examples: [
            ['ABCC', 'Allcoin', 'BTC-Alpha', 'BTCTurk', 'Bibox', 'n.exchange', 'p2pb2b', 'xBTCe'],
          ],
        }),
      ),
      currency_base: v.pipe(
        v.string(),
        v.description('Base currency of the cryptocurrency pair'),
        v.metadata({ examples: ['Bitcoin'] }),
      ),
      currency_quote: v.pipe(
        v.string(),
        v.description('Quote currency of the cryptocurrency pair'),
        v.metadata({ examples: ['US Dollar'] }),
      ),
    }),
    v.description('CryptocurrencyResponseItem represents details of a cryptocurrency'),
  ),
  v.metadata({ ref: 'CryptocurrencyResponseItem' }),
)

export type CryptocurrencyResponseItem = v.InferOutput<typeof CryptocurrencyResponseItemSchema>

export const DirectHolderItemSchema = v.pipe(
  v.object({
    entity_name: v.pipe(
      v.string(),
      v.description('Refers to the legal name of the institution'),
      v.metadata({ examples: ['Public Investment Fund (Investment Company)'] }),
    ),
    date_reported: v.optional(
      v.pipe(
        v.string(),
        v.description('Refers to date reported'),
        v.metadata({ examples: ['2025-03-13'] }),
      ),
    ),
    shares: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Refers to the number of shares owned'),
        v.metadata({ examples: [53600000] }),
      ),
    ),
    value: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Total value of shares owned, calculated by multiplying `shares` by the current price',
        ),
        v.metadata({ examples: [43148000000] }),
      ),
    ),
    percent_held: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Represents the percentage of shares outstanding that are owned by the financial institution',
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
  }),
  v.metadata({ ref: 'DirectHolderItem' }),
)

export type DirectHolderItem = v.InferOutput<typeof DirectHolderItemSchema>

export const DividendsCalendarItemSchema = v.pipe(
  v.pipe(
    v.object({
      symbol: v.optional(
        v.pipe(
          v.string(),
          v.description('Ticker symbol of instrument'),
          v.metadata({ examples: ['MSFT'] }),
        ),
      ),
      mic_code: v.optional(
        v.pipe(
          v.string(),
          v.description('Market identifier code (MIC) under ISO 10383 standard'),
          v.metadata({ examples: ['XNGS'] }),
        ),
      ),
      exchange: v.optional(
        v.pipe(
          v.string(),
          v.description('Exchange where instrument is traded'),
          v.metadata({ examples: ['NASDAQ'] }),
        ),
      ),
      ex_date: v.pipe(
        v.string(),
        v.description('Stands for the ex date'),
        v.metadata({ examples: ['2024-02-14'] }),
      ),
      amount: v.pipe(
        v.number(),
        v.description('Dividend payment amount'),
        v.metadata({ examples: [0.75] }),
      ),
    }),
    v.description('DividendsCalendarItem represents details of a dividend'),
  ),
  v.metadata({ ref: 'DividendsCalendarItem' }),
)

export type DividendsCalendarItem = v.InferOutput<typeof DividendsCalendarItemSchema>

export const ETFsListResponseItemSchema = v.pipe(
  v.object({
    symbol: v.pipe(
      v.string(),
      v.description('Instrument symbol (ticker)'),
      v.metadata({ examples: ['IVV'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Full name of the fund'),
      v.metadata({ examples: ['iShares Core S&P 500 ETF'] }),
    ),
    country: v.pipe(
      v.string(),
      v.description('Country of fund incorporation'),
      v.metadata({ examples: ['United States'] }),
    ),
    mic_code: v.pipe(
      v.string(),
      v.description('Market identifier code (MIC) under ISO 10383 standard'),
      v.metadata({ examples: ['XNAS'] }),
    ),
    fund_family: v.pipe(
      v.string(),
      v.description('Investment company that manages the fund'),
      v.metadata({ examples: ['iShares'] }),
    ),
    fund_type: v.pipe(
      v.string(),
      v.description('Type of fund'),
      v.metadata({ examples: ['Large Blend'] }),
    ),
  }),
  v.metadata({ ref: 'ETFsListResponseItem' }),
)

export type ETFsListResponseItem = v.InferOutput<typeof ETFsListResponseItemSchema>

export const EarningsItemSchema = v.pipe(
  v.object({
    date: v.pipe(
      v.string(),
      v.description('Date of earning release'),
      v.metadata({ examples: ['2020-04-30'] }),
    ),
    time: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Time of earning release, can be either of the following values: `Pre Market`, `After Hours`, `Time Not Supplied`',
        ),
        v.metadata({ examples: ['After Hours'] }),
      ),
    ),
    eps_estimate: v.optional(
      v.pipe(
        v.number(),
        v.description('Analyst estimate of the future company earning'),
        v.metadata({ examples: [2.09] }),
      ),
    ),
    eps_actual: v.optional(
      v.pipe(
        v.number(),
        v.description('Actual value of reported earning'),
        v.metadata({ examples: [2.55] }),
      ),
    ),
    difference: v.optional(
      v.pipe(
        v.number(),
        v.description('Delta between `eps_actual` and `eps_estimate`'),
        v.metadata({ examples: [0.46] }),
      ),
    ),
    surprise_prc: v.optional(
      v.pipe(
        v.number(),
        v.description('Surprise in the percentage of the `eps_actual` related to `eps_estimate`'),
        v.metadata({ examples: [22.01] }),
      ),
    ),
  }),
  v.metadata({ ref: 'EarningsItem' }),
)

export type EarningsItem = v.InferOutput<typeof EarningsItemSchema>

export const EdgarFilingFileSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('File name'),
        v.metadata({ examples: ['primary_doc.html'] }),
      ),
      size: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('File size'),
          v.metadata({ examples: [2980] }),
        ),
      ),
      type: v.pipe(v.string(), v.description('File type'), v.metadata({ examples: ['144'] })),
      url: v.pipe(
        v.string(),
        v.description('File full url'),
        v.metadata({
          examples: [
            'https://www.sec.gov/Archives/edgar/data/1711463/000197185724000581/primary_doc.xml',
          ],
        }),
      ),
    }),
    v.description('Filing file object'),
  ),
  v.metadata({ ref: 'EdgarFilingFile' }),
)

export type EdgarFilingFile = v.InferOutput<typeof EdgarFilingFileSchema>

export const EdgarFilingValueSchema = v.pipe(
  v.pipe(
    v.object({
      cik: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('CIK code'),
        v.metadata({ examples: [1711463] }),
      ),
      filed_at: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Filing date in UNIX timestamp'),
        v.metadata({ examples: [1726617600] }),
      ),
      files: v.optional(v.pipe(v.array(EdgarFilingFileSchema), v.description('Filing files'))),
      filing_url: v.pipe(
        v.string(),
        v.description('Full URL of the filing'),
        v.metadata({
          examples: [
            'https://www.sec.gov/Archives/edgar/data/1711463/0001971857-24-000581-index.htm',
          ],
        }),
      ),
      form_type: v.pipe(
        v.string(),
        v.description('Filing form type'),
        v.metadata({ examples: ['144'] }),
      ),
      ticker: v.pipe(
        v.array(v.string()),
        v.description('Ticker symbols associated with the filing'),
        v.metadata({ examples: [['AAPL']] }),
      ),
    }),
    v.description('Filing value object'),
  ),
  v.metadata({ ref: 'EdgarFilingValue' }),
)

export type EdgarFilingValue = v.InferOutput<typeof EdgarFilingValueSchema>

export const EtfResponseItemAccessSchema = v.pipe(
  v.pipe(
    v.object({
      global: v.pipe(
        v.string(),
        v.description('Level of access to the symbol'),
        v.metadata({ examples: ['Basic'] }),
      ),
      plan: v.pipe(
        v.string(),
        v.description('The individual plan name for the symbol'),
        v.metadata({ examples: ['Basic'] }),
      ),
      plan_business: v.pipe(
        v.string(),
        v.description('The business plan name for the symbol'),
        v.metadata({ examples: ['Basic'] }),
      ),
    }),
    v.description('Info on which plan symbol is available (displayed then `show_plan` is `true`)'),
  ),
  v.metadata({ ref: 'EtfResponseItem_access' }),
)

export type EtfResponseItemAccess = v.InferOutput<typeof EtfResponseItemAccessSchema>

export const EtfResponseItemSchema = v.pipe(
  v.pipe(
    v.object({
      symbol: v.pipe(
        v.string(),
        v.description('Instrument symbol (ticker)'),
        v.metadata({ examples: ['SPY'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Full name of the ETF'),
        v.metadata({ examples: ['SPDR S&P 500 ETF Trust'] }),
      ),
      currency: v.pipe(
        v.string(),
        v.description('Currency of the ETF according to the ISO 4217 standard'),
        v.metadata({ examples: ['USD'] }),
      ),
      exchange: v.pipe(
        v.string(),
        v.description('Exchange where the ETF is traded'),
        v.metadata({ examples: ['NYSE'] }),
      ),
      mic_code: v.pipe(
        v.string(),
        v.description('Market identifier code (MIC) under ISO 10383 standard'),
        v.metadata({ examples: ['ARCX'] }),
      ),
      country: v.pipe(
        v.string(),
        v.description('Country where the ETF is located'),
        v.metadata({ examples: ['United States'] }),
      ),
      figi_code: v.pipe(
        v.string(),
        v.description('Financial instrument global identifier (FIGI)'),
        v.metadata({ examples: ['BBG000BDTF76'] }),
      ),
      cfi_code: v.pipe(
        v.string(),
        v.description('Classification of Financial Instruments (CFI)'),
        v.metadata({ examples: ['CECILU'] }),
      ),
      isin: v.pipe(
        v.string(),
        v.description(
          'International securities identification number (ISIN). Available with the <a href="https://twelvedata.com/account/add-ons">ISIN Data add-on</a>.',
        ),
        v.metadata({ examples: ['US78462F1030'] }),
      ),
      cusip: v.pipe(
        v.string(),
        v.description(
          'A unique nine-character alphanumeric code used to identify financial securities, ensuring accurate data retrieval for the specified asset. Available with the <a href="https://twelvedata.com/account/add-ons">CUSIP Data add-on</a>.',
        ),
        v.metadata({ examples: ['037833100'] }),
      ),
      access: v.optional(EtfResponseItemAccessSchema),
    }),
    v.description('EtfResponseItem represents details of an ETF'),
  ),
  v.metadata({ ref: 'EtfResponseItem' }),
)

export type EtfResponseItem = v.InferOutput<typeof EtfResponseItemSchema>

export const ExchangeScheduleSessionSchema = v.pipe(
  v.pipe(
    v.object({
      open_time: v.pipe(
        v.string(),
        v.description('Opening time of the session'),
        v.metadata({ examples: ['04:00:00'] }),
      ),
      close_time: v.pipe(
        v.string(),
        v.description('Closing time of the session'),
        v.metadata({ examples: ['09:30:00'] }),
      ),
      session_name: v.pipe(
        v.string(),
        v.description('Name of the session'),
        v.metadata({ examples: ['Pre market'] }),
      ),
      session_type: v.pipe(
        v.string(),
        v.description('Type of the session'),
        v.metadata({ examples: ['pre'] }),
      ),
    }),
    v.description('ExchangeScheduleSession represents a trading session'),
  ),
  v.metadata({ ref: 'ExchangeScheduleSession' }),
)

export type ExchangeScheduleSession = v.InferOutput<typeof ExchangeScheduleSessionSchema>

export const ExchangeScheduleResponseItemSchema = v.pipe(
  v.pipe(
    v.object({
      title: v.pipe(
        v.string(),
        v.description('Official name of exchange'),
        v.metadata({ examples: ['NASDAQ/NGS (Global Select Market)'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of exchange'),
        v.metadata({ examples: ['NASDAQ'] }),
      ),
      code: v.pipe(
        v.string(),
        v.description('Market identifier code (MIC) under ISO 10383 standard'),
        v.metadata({ examples: ['XNYS'] }),
      ),
      country: v.pipe(
        v.string(),
        v.description('Country to which stock exchange belongs to'),
        v.metadata({ examples: ['United States'] }),
      ),
      time_zone: v.pipe(
        v.string(),
        v.description('Time zone where exchange is located'),
        v.metadata({ examples: ['America/New_York'] }),
      ),
      sessions: v.pipe(
        v.array(ExchangeScheduleSessionSchema),
        v.description('Exchange trading hours'),
      ),
    }),
    v.description('ExchangeScheduleResponseItem represents details of an exchange schedule'),
  ),
  v.metadata({ ref: 'ExchangeScheduleResponseItem' }),
)

export type ExchangeScheduleResponseItem = v.InferOutput<typeof ExchangeScheduleResponseItemSchema>

export const ExchangesResponseItemAccessSchema = v.pipe(
  v.pipe(
    v.object({
      global: v.pipe(
        v.string(),
        v.description('Level of access to the symbol'),
        v.metadata({ examples: ['Pro'] }),
      ),
      plan: v.pipe(
        v.string(),
        v.description('The individual plan name for the symbol'),
        v.metadata({ examples: ['Pro'] }),
      ),
      plan_business: v.pipe(
        v.string(),
        v.description('The business plan name for the symbol'),
        v.metadata({ examples: ['Venture'] }),
      ),
    }),
    v.description('Info on which plan symbol is available (displayed then `show_plan` is `true`)'),
  ),
  v.metadata({ ref: 'ExchangesResponseItemAccess' }),
)

export type ExchangesResponseItemAccess = v.InferOutput<typeof ExchangesResponseItemAccessSchema>

export const ExchangesResponseItemSchema = v.pipe(
  v.pipe(
    v.object({
      title: v.pipe(
        v.string(),
        v.description('Title of exchange'),
        v.metadata({ examples: ['Argentinian Stock Exchange'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of exchange'),
        v.metadata({ examples: ['BCBA'] }),
      ),
      code: v.pipe(
        v.string(),
        v.description('Market identifier code (MIC) under ISO 10383 standard'),
        v.metadata({ examples: ['XBUE'] }),
      ),
      country: v.pipe(
        v.string(),
        v.description('Country to which stock exchange belongs to'),
        v.metadata({ examples: ['Argentina'] }),
      ),
      timezone: v.pipe(
        v.string(),
        v.description('Time zone where exchange is located'),
        v.metadata({ examples: ['America/Argentina/Buenos_Aires'] }),
      ),
      access: v.optional(ExchangesResponseItemAccessSchema),
    }),
    v.description('ExchangesResponseItem represents details of an exchange'),
  ),
  v.metadata({ ref: 'ExchangesResponseItem' }),
)

export type ExchangesResponseItem = v.InferOutput<typeof ExchangesResponseItemSchema>

export const ForexResponseItemSchema = v.pipe(
  v.pipe(
    v.object({
      symbol: v.pipe(
        v.string(),
        v.description('Currency pair according to ISO 4217 standard codes with slash(/) delimiter'),
        v.metadata({ examples: ['EUR/USD'] }),
      ),
      currency_group: v.pipe(
        v.string(),
        v.description(
          'Group to which currency pair belongs to, could be: Major, Minor, Exotic and Exotic-Cross',
        ),
        v.metadata({ examples: ['Major'] }),
      ),
      currency_base: v.pipe(
        v.string(),
        v.description('Base currency name according to ISO 4217 standard'),
        v.metadata({ examples: ['EUR'] }),
      ),
      currency_quote: v.pipe(
        v.string(),
        v.description('Quote currency name according to ISO 4217 standard'),
        v.metadata({ examples: ['USD'] }),
      ),
    }),
    v.description('ForexResponseItem represents details of a forex pair'),
  ),
  v.metadata({ ref: 'ForexResponseItem' }),
)

export type ForexResponseItem = v.InferOutput<typeof ForexResponseItemSchema>

export const FundHolderItemSchema = v.pipe(
  v.object({
    entity_name: v.pipe(
      v.string(),
      v.description('Refers to the legal name of the institution'),
      v.metadata({ examples: ['VANGUARD INDEX FUNDS-Vanguard Total Stock Market Index Fund'] }),
    ),
    date_reported: v.optional(
      v.pipe(
        v.string(),
        v.description('Refers to date reported'),
        v.metadata({ examples: ['2025-09-30'] }),
      ),
    ),
    shares: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Refers to the number of shares owned'),
        v.metadata({ examples: [467135722] }),
      ),
    ),
    value: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Total value of shares owned, calculated by multiplying `shares` by the current price',
        ),
        v.metadata({ examples: [129695568698] }),
      ),
    ),
    percent_held: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Represents the percentage of shares outstanding that are owned by the financial institution',
        ),
        v.metadata({ examples: [0.031600002] }),
      ),
    ),
  }),
  v.metadata({ ref: 'FundHolderItem' }),
)

export type FundHolderItem = v.InferOutput<typeof FundHolderItemSchema>

export const FundResponseItemSchema = v.pipe(
  v.pipe(
    v.object({
      symbol: v.pipe(
        v.string(),
        v.description('Instrument symbol (ticker)'),
        v.metadata({ examples: ['DIVI'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Full name of the fund'),
        v.metadata({ examples: ['AdvisorShares Athena High Dividend ETF'] }),
      ),
      country: v.pipe(
        v.string(),
        v.description('Country where the fund is located'),
        v.metadata({ examples: ['United States'] }),
      ),
      currency: v.pipe(
        v.string(),
        v.description('Currency of the fund according to the ISO 4217 standard'),
        v.metadata({ examples: ['USD'] }),
      ),
      exchange: v.pipe(
        v.string(),
        v.description('Exchange where the fund is traded'),
        v.metadata({ examples: ['NYSE'] }),
      ),
      mic_code: v.pipe(
        v.string(),
        v.description('Market identifier code (MIC) under ISO 10383 standard'),
        v.metadata({ examples: ['ARCX'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('Type of the fund'),
        v.metadata({ examples: ['ETF'] }),
      ),
      figi_code: v.pipe(
        v.string(),
        v.description('Financial instrument global identifier (FIGI)'),
        v.metadata({ examples: ['BBG00161BCW4'] }),
      ),
      cfi_code: v.pipe(
        v.string(),
        v.description('Classification of Financial Instruments (CFI)'),
        v.metadata({ examples: ['CECILU'] }),
      ),
      isin: v.pipe(
        v.string(),
        v.description(
          'International securities identification number (ISIN). Available with the <a href="https://twelvedata.com/account/add-ons">ISIN Data add-on</a>.',
        ),
        v.metadata({ examples: ['GB00B65TLW28'] }),
      ),
      cusip: v.pipe(
        v.string(),
        v.description(
          'A unique nine-character alphanumeric code used to identify financial securities, ensuring accurate data retrieval for the specified asset. Available with the <a href="https://twelvedata.com/account/add-ons">CUSIP Data add-on</a>.',
        ),
        v.metadata({ examples: ['35473P108'] }),
      ),
      access: v.optional(EtfResponseItemAccessSchema),
    }),
    v.description('FundResponseItem represents details of a fund'),
  ),
  v.metadata({ ref: 'FundResponseItem' }),
)

export type FundResponseItem = v.InferOutput<typeof FundResponseItemSchema>

export const GetAssetsResponseItemSchema = v.pipe(
  v.object({
    code: v.pipe(v.string(), v.description('Currency code'), v.metadata({ examples: ['AUD'] })),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('Description of the asset'),
        v.metadata({ examples: ['Australian Dollar'] }),
      ),
    ),
    icon: v.optional(
      v.pipe(
        v.string(),
        v.description('Icon of the asset'),
        v.metadata({ examples: ['https://twelvedata.com/icons/AUD.svg'] }),
      ),
    ),
    mic_code: v.pipe(
      v.string(),
      v.description('Market identifier code, e.g. DIGITAL_CURRENCY, PHYSICAL_CURRENCY, etc.'),
      v.metadata({ examples: ['PHYSICAL_CURRENCY'] }),
    ),
    symbol: v.optional(
      v.pipe(v.string(), v.description('Currency symbol'), v.metadata({ examples: ['A$'] })),
    ),
  }),
  v.metadata({ ref: 'GetAssetsResponseItem' }),
)

export type GetAssetsResponseItem = v.InferOutput<typeof GetAssetsResponseItemSchema>

export const IncomeStatementBlockOperatingExpenseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        research_and_development: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Refers to research & development (R&D) expenses'),
          v.metadata({ examples: [6306000000] }),
        ),
        selling_general_and_administrative: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Refers to selling, general and administrative (SG&A) expenses'),
          v.metadata({ examples: [6449000000] }),
        ),
        other_operating_expenses: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Refers to other operating expenses'),
          v.metadata({ examples: [0] }),
        ),
      }),
    ),
    v.description('Operating expense details'),
  ),
  v.metadata({ ref: 'IncomeStatementBlock_operating_expense' }),
)

export type IncomeStatementBlockOperatingExpense = v.InferOutput<
  typeof IncomeStatementBlockOperatingExpenseSchema
>

export const IncomeStatementBlockNonOperatingInterestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        income: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Refers to non-operating interest income'),
          v.metadata({ examples: [650000000] }),
        ),
        expense: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Refers to non-operating interest expense'),
          v.metadata({ examples: [694000000] }),
        ),
      }),
    ),
    v.description('Non-operating interest details'),
  ),
  v.metadata({ ref: 'IncomeStatementBlock_non_operating_interest' }),
)

export type IncomeStatementBlockNonOperatingInterest = v.InferOutput<
  typeof IncomeStatementBlockNonOperatingInterestSchema
>

export const IncomeStatementBlockSchema = v.pipe(
  v.object({
    fiscal_date: v.pipe(
      v.string(),
      v.description('Date of fiscal period ending'),
      v.metadata({ examples: ['2021-12-31'] }),
    ),
    quarter: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Fiscal quarter. Visible when `&period=quarterly`'),
        v.metadata({ examples: [1] }),
      ),
    ),
    year: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Fiscal year'),
        v.metadata({ examples: [2022] }),
      ),
    ),
    sales: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Refers to total reported revenue'),
        v.metadata({ examples: [123945000000] }),
      ),
    ),
    cost_of_goods: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Refers to cost of revenue'),
        v.metadata({ examples: [69702000000] }),
      ),
    ),
    gross_profit: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Refers to net gross profit: `sales` - `cost_of_goods`'),
        v.metadata({ examples: [54243000000] }),
      ),
    ),
    operating_expense: v.optional(IncomeStatementBlockOperatingExpenseSchema),
    operating_income: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Refers to net operating income: `gross_profit` - `research_and_development` - `selling_general_and_administrative`',
        ),
        v.metadata({ examples: [41488000000] }),
      ),
    ),
    non_operating_interest: v.optional(IncomeStatementBlockNonOperatingInterestSchema),
    other_income_expense: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Refers to other incomes or expenses'),
        v.metadata({ examples: [-203000000] }),
      ),
    ),
    pretax_income: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Refers to earnings before tax: `operating_income` + `net_non_operating_interest` - `other_income_expense`',
        ),
        v.metadata({ examples: [41241000000] }),
      ),
    ),
    income_tax: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Refers to a tax provision'),
        v.metadata({ examples: [6611000000] }),
      ),
    ),
    net_income: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Refers to net income: `pretax_income` - `income_tax`'),
        v.metadata({ examples: [34630000000] }),
      ),
    ),
    eps_basic: v.optional(
      v.pipe(
        v.number(),
        v.description('Refers to earnings per share (EPS)'),
        v.metadata({ examples: [2.11] }),
      ),
    ),
    eps_diluted: v.optional(
      v.pipe(
        v.number(),
        v.description('Refers to diluted earnings per share (EPS)'),
        v.metadata({ examples: [2.1] }),
      ),
    ),
    basic_shares_outstanding: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Refers for the shares outstanding held by all its shareholders'),
        v.metadata({ examples: [16391724000] }),
      ),
    ),
    diluted_shares_outstanding: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Refers to the total number of shares a company would have if all dilutive securities were exercised and converted into shares',
        ),
        v.metadata({ examples: [16391724000] }),
      ),
    ),
    ebit: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Refers to earnings before interest and taxes (EBIT) measure'),
        v.metadata({ examples: [41488000000] }),
      ),
    ),
    ebitda: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Refers to EBITDA (earnings before interest, taxes, depreciation, and amortization) measure',
        ),
        v.metadata({ examples: [44632000000] }),
      ),
    ),
    net_income_continuous_operations: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Refers to the after-tax earnings that a business has generated from its operational activities',
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    minority_interests: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Refers to amount of minority interests paid out'),
        v.metadata({ examples: [0] }),
      ),
    ),
    preferred_stock_dividends: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          "Refers to dividend that is allocated to and paid on a company's preferred shares",
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
  }),
  v.metadata({ ref: 'IncomeStatementBlock' }),
)

export type IncomeStatementBlock = v.InferOutput<typeof IncomeStatementBlockSchema>

export const IncomeStatementItemRevenueSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        total_revenue: v.pipe(
          v.number(),
          v.description('Total revenue'),
          v.metadata({ examples: [383285000000] }),
        ),
        operating_revenue: v.pipe(
          v.number(),
          v.description('Operating revenue'),
          v.metadata({ examples: [383285000000] }),
        ),
      }),
    ),
    v.description('Revenue information'),
  ),
  v.metadata({ ref: 'IncomeStatementItem_revenue' }),
)

export type IncomeStatementItemRevenue = v.InferOutput<typeof IncomeStatementItemRevenueSchema>

export const IncomeStatementItemGrossProfitCostOfRevenueSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cost_of_revenue_value: v.pipe(
          v.number(),
          v.description('Cost of revenue value'),
          v.metadata({ examples: [214137000000] }),
        ),
        excise_taxes: v.pipe(
          v.number(),
          v.description('Excise taxes'),
          v.metadata({ examples: [214137000000] }),
        ),
        reconciled_cost_of_revenue: v.pipe(
          v.number(),
          v.description('Reconciled cost of revenue'),
          v.metadata({ examples: [214137000000] }),
        ),
      }),
    ),
    v.description('Cost of revenue information'),
  ),
  v.metadata({ ref: 'IncomeStatementItem_gross_profit_cost_of_revenue' }),
)

export type IncomeStatementItemGrossProfitCostOfRevenue = v.InferOutput<
  typeof IncomeStatementItemGrossProfitCostOfRevenueSchema
>

export const IncomeStatementItemGrossProfitSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gross_profit_value: v.pipe(
          v.number(),
          v.description('Gross profit value'),
          v.metadata({ examples: [169148000000] }),
        ),
        cost_of_revenue: IncomeStatementItemGrossProfitCostOfRevenueSchema,
      }),
    ),
    v.description('Gross profit information'),
  ),
  v.metadata({ ref: 'IncomeStatementItem_gross_profit' }),
)

export type IncomeStatementItemGrossProfit = v.InferOutput<
  typeof IncomeStatementItemGrossProfitSchema
>

export const IncomeStatementItemOperatingIncomeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        operating_income_value: v.pipe(
          v.number(),
          v.description('Operating income value'),
          v.metadata({ examples: [114301000000] }),
        ),
        total_operating_income_as_reported: v.pipe(
          v.number(),
          v.description('Total operating income as reported'),
          v.metadata({ examples: [114301000000] }),
        ),
        operating_expense: v.pipe(
          v.number(),
          v.description('Operating expense'),
          v.metadata({ examples: [54847000000] }),
        ),
        other_operating_expenses: v.pipe(
          v.number(),
          v.description('Other operating expenses'),
          v.metadata({ examples: [114301000000] }),
        ),
        total_expenses: v.pipe(
          v.number(),
          v.description('Total expenses'),
          v.metadata({ examples: [268984000000] }),
        ),
      }),
    ),
    v.description('Operating income information'),
  ),
  v.metadata({ ref: 'IncomeStatementItem_operating_income' }),
)

export type IncomeStatementItemOperatingIncome = v.InferOutput<
  typeof IncomeStatementItemOperatingIncomeSchema
>

export const IncomeStatementItemNetIncomeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        net_income_value: v.pipe(
          v.number(),
          v.description('Net income value'),
          v.metadata({ examples: [96995000000] }),
        ),
        net_income_common_stockholders: v.pipe(
          v.number(),
          v.description('Net income common stockholders'),
          v.metadata({ examples: [96995000000] }),
        ),
        net_income_including_noncontrolling_interests: v.pipe(
          v.number(),
          v.description('Net income including noncontrolling interests'),
          v.metadata({ examples: [96995000000] }),
        ),
        net_income_from_tax_loss_carryforward: v.pipe(
          v.number(),
          v.description('Net income from tax loss carryforward'),
          v.metadata({ examples: [96995000000] }),
        ),
        net_income_extraordinary: v.pipe(
          v.number(),
          v.description('Net income extraordinary'),
          v.metadata({ examples: [96995000000] }),
        ),
        net_income_discontinuous_operations: v.pipe(
          v.number(),
          v.description('Net income discontinuous operations'),
          v.metadata({ examples: [96995000000] }),
        ),
        net_income_continuous_operations: v.pipe(
          v.number(),
          v.description('Net income continuous operations'),
          v.metadata({ examples: [96995000000] }),
        ),
        net_income_from_continuing_operation_net_minority_interest: v.pipe(
          v.number(),
          v.description('Net income from continuing operation net minority interest'),
          v.metadata({ examples: [96995000000] }),
        ),
        net_income_from_continuing_and_discontinued_operation: v.pipe(
          v.number(),
          v.description('Net income from continuing and discontinued operation'),
          v.metadata({ examples: [96995000000] }),
        ),
        normalized_income: v.pipe(
          v.number(),
          v.description('Normalized income'),
          v.metadata({ examples: [96995000000] }),
        ),
        minority_interests: v.pipe(
          v.number(),
          v.description('Minority interests'),
          v.metadata({ examples: [96995000000] }),
        ),
      }),
    ),
    v.description('Net income information'),
  ),
  v.metadata({ ref: 'IncomeStatementItem_net_income' }),
)

export type IncomeStatementItemNetIncome = v.InferOutput<typeof IncomeStatementItemNetIncomeSchema>

export const IncomeStatementItemEarningsPerShareSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        diluted_eps: v.pipe(
          v.number(),
          v.description('Diluted EPS'),
          v.metadata({ examples: [6.13] }),
        ),
        basic_eps: v.pipe(v.number(), v.description('Basic EPS'), v.metadata({ examples: [6.16] })),
        continuing_and_discontinued_diluted_eps: v.pipe(
          v.number(),
          v.description('Continuing and discontinued diluted EPS'),
          v.metadata({ examples: [6.16] }),
        ),
        continuing_and_discontinued_basic_eps: v.pipe(
          v.number(),
          v.description('Continuing and discontinued basic EPS'),
          v.metadata({ examples: [6.16] }),
        ),
        normalized_diluted_eps: v.pipe(
          v.number(),
          v.description('Normalized diluted EPS'),
          v.metadata({ examples: [6.16] }),
        ),
        normalized_basic_eps: v.pipe(
          v.number(),
          v.description('Normalized basic EPS'),
          v.metadata({ examples: [6.16] }),
        ),
        reported_normalized_diluted_eps: v.pipe(
          v.number(),
          v.description('Reported normalized diluted EPS'),
          v.metadata({ examples: [6.16] }),
        ),
        reported_normalized_basic_eps: v.pipe(
          v.number(),
          v.description('Reported normalized basic EPS'),
          v.metadata({ examples: [6.16] }),
        ),
        diluted_eps_other_gains_losses: v.pipe(
          v.number(),
          v.description('Diluted EPS other gains losses'),
          v.metadata({ examples: [6.16] }),
        ),
        tax_loss_carryforward_diluted_eps: v.pipe(
          v.number(),
          v.description('Tax loss carryforward diluted EPS'),
          v.metadata({ examples: [6.16] }),
        ),
        diluted_accounting_change: v.pipe(
          v.number(),
          v.description('Diluted accounting change'),
          v.metadata({ examples: [6.16] }),
        ),
        diluted_extraordinary: v.pipe(
          v.number(),
          v.description('Diluted extraordinary'),
          v.metadata({ examples: [6.16] }),
        ),
        diluted_discontinuous_operations: v.pipe(
          v.number(),
          v.description('Diluted discontinuous operations'),
          v.metadata({ examples: [6.16] }),
        ),
        diluted_continuous_operations: v.pipe(
          v.number(),
          v.description('Diluted continuous operations'),
          v.metadata({ examples: [6.16] }),
        ),
        basic_eps_other_gains_losses: v.pipe(
          v.number(),
          v.description('Basic EPS other gains losses'),
          v.metadata({ examples: [6.16] }),
        ),
        tax_loss_carryforward_basic_eps: v.pipe(
          v.number(),
          v.description('Tax loss carryforward basic EPS'),
          v.metadata({ examples: [6.16] }),
        ),
        basic_accounting_change: v.pipe(
          v.number(),
          v.description('Basic accounting change'),
          v.metadata({ examples: [6.16] }),
        ),
        basic_extraordinary: v.pipe(
          v.number(),
          v.description('Basic extraordinary'),
          v.metadata({ examples: [6.16] }),
        ),
        basic_discontinuous_operations: v.pipe(
          v.number(),
          v.description('Basic discontinuous operations'),
          v.metadata({ examples: [6.16] }),
        ),
        basic_continuous_operations: v.pipe(
          v.number(),
          v.description('Basic continuous operations'),
          v.metadata({ examples: [6.16] }),
        ),
        diluted_ni_avail_to_common_stockholders: v.pipe(
          v.number(),
          v.description('Diluted NI available to common stockholders'),
          v.metadata({ examples: [96995000000] }),
        ),
        average_dilution_earnings: v.pipe(
          v.number(),
          v.description('Average dilution earnings'),
          v.metadata({ examples: [96995000000] }),
        ),
      }),
    ),
    v.description('Earnings per share information'),
  ),
  v.metadata({ ref: 'IncomeStatementItem_earnings_per_share' }),
)

export type IncomeStatementItemEarningsPerShare = v.InferOutput<
  typeof IncomeStatementItemEarningsPerShareSchema
>

export const IncomeStatementItemExpensesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        total_expenses: v.pipe(
          v.number(),
          v.description('Total expenses'),
          v.metadata({ examples: [268984000000] }),
        ),
        selling_general_and_administration_expense: v.pipe(
          v.number(),
          v.description('Selling general and administration expense'),
          v.metadata({ examples: [24932000000] }),
        ),
        selling_and_marketing_expense: v.pipe(
          v.number(),
          v.description('Selling and marketing expense'),
          v.metadata({ examples: [24932000000] }),
        ),
        general_and_administrative_expense: v.pipe(
          v.number(),
          v.description('General and administrative expense'),
          v.metadata({ examples: [24932000000] }),
        ),
        other_general_and_administrative_expense: v.pipe(
          v.number(),
          v.description('Other general and administrative expense'),
          v.metadata({ examples: [24932000000] }),
        ),
        depreciation_amortization_depletion_income_statement: v.pipe(
          v.number(),
          v.description('Depreciation amortization depletion income statement'),
          v.metadata({ examples: [29915000000] }),
        ),
        research_and_development_expense: v.pipe(
          v.number(),
          v.description('Research and development expense'),
          v.metadata({ examples: [29915000000] }),
        ),
        insurance_and_claims_expense: v.pipe(
          v.number(),
          v.description('Insurance and claims expense'),
          v.metadata({ examples: [29915000000] }),
        ),
        rent_and_landing_fees: v.pipe(
          v.number(),
          v.description('Rent and landing fees'),
          v.metadata({ examples: [29915000000] }),
        ),
        salaries_and_wages_expense: v.pipe(
          v.number(),
          v.description('Salaries and wages expense'),
          v.metadata({ examples: [29915000000] }),
        ),
        rent_expense_supplemental: v.pipe(
          v.number(),
          v.description('Rent expense supplemental'),
          v.metadata({ examples: [29915000000] }),
        ),
        provision_for_doubtful_accounts: v.pipe(
          v.number(),
          v.description('Provision for doubtful accounts'),
          v.metadata({ examples: [29915000000] }),
        ),
      }),
    ),
    v.description('Expenses information'),
  ),
  v.metadata({ ref: 'IncomeStatementItem_expenses' }),
)

export type IncomeStatementItemExpenses = v.InferOutput<typeof IncomeStatementItemExpensesSchema>

export const IncomeStatementItemInterestIncomeAndExpenseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        interest_income: v.pipe(
          v.number(),
          v.description('Interest income'),
          v.metadata({ examples: [3750000000] }),
        ),
        interest_expense: v.pipe(
          v.number(),
          v.description('Interest expense'),
          v.metadata({ examples: [3933000000] }),
        ),
        net_interest_income: v.pipe(
          v.number(),
          v.description('Net interest income'),
          v.metadata({ examples: [-183000000] }),
        ),
        net_non_operating_interest_income_expense: v.pipe(
          v.number(),
          v.description('Net non operating interest income expense'),
          v.metadata({ examples: [-183000000] }),
        ),
        interest_expense_non_operating: v.pipe(
          v.number(),
          v.description('Interest expense non operating'),
          v.metadata({ examples: [3933000000] }),
        ),
        interest_income_non_operating: v.pipe(
          v.number(),
          v.description('Interest income non operating'),
          v.metadata({ examples: [3750000000] }),
        ),
      }),
    ),
    v.description('Interest income and expense information'),
  ),
  v.metadata({ ref: 'IncomeStatementItem_interest_income_and_expense' }),
)

export type IncomeStatementItemInterestIncomeAndExpense = v.InferOutput<
  typeof IncomeStatementItemInterestIncomeAndExpenseSchema
>

export const IncomeStatementItemOtherIncomeAndExpensesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        other_income_expense: v.pipe(
          v.number(),
          v.description('Other income expense'),
          v.metadata({ examples: [-382000000] }),
        ),
        other_non_operating_income_expenses: v.pipe(
          v.number(),
          v.description('Other non operating income expenses'),
          v.metadata({ examples: [-382000000] }),
        ),
        special_income_charges: v.pipe(
          v.number(),
          v.description('Special income charges'),
          v.metadata({ examples: [382000000] }),
        ),
        gain_on_sale_of_ppe: v.pipe(
          v.number(),
          v.description('Gain on sale of PPE'),
          v.metadata({ examples: [382000000] }),
        ),
        gain_on_sale_of_business: v.pipe(
          v.number(),
          v.description('Gain on sale of business'),
          v.metadata({ examples: [382000000] }),
        ),
        gain_on_sale_of_security: v.pipe(
          v.number(),
          v.description('Gain on sale of security'),
          v.metadata({ examples: [382000000] }),
        ),
        other_special_charges: v.pipe(
          v.number(),
          v.description('Other special charges'),
          v.metadata({ examples: [382000000] }),
        ),
        write_off: v.pipe(
          v.number(),
          v.description('Write off'),
          v.metadata({ examples: [382000000] }),
        ),
        impairment_of_capital_assets: v.pipe(
          v.number(),
          v.description('Impairment of capital assets'),
          v.metadata({ examples: [382000000] }),
        ),
        restructuring_and_merger_acquisition: v.pipe(
          v.number(),
          v.description('Restructuring and merger acquisition'),
          v.metadata({ examples: [382000000] }),
        ),
        securities_amortization: v.pipe(
          v.number(),
          v.description('Securities amortization'),
          v.metadata({ examples: [382000000] }),
        ),
        earnings_from_equity_interest: v.pipe(
          v.number(),
          v.description('Earnings from equity interest'),
          v.metadata({ examples: [382000000] }),
        ),
        earnings_from_equity_interest_net_of_tax: v.pipe(
          v.number(),
          v.description('Earnings from equity interest net of tax'),
          v.metadata({ examples: [382000000] }),
        ),
        total_other_finance_cost: v.pipe(
          v.number(),
          v.description('Total other finance cost'),
          v.metadata({ examples: [382000000] }),
        ),
      }),
    ),
    v.description('Other income and expenses information'),
  ),
  v.metadata({ ref: 'IncomeStatementItem_other_income_and_expenses' }),
)

export type IncomeStatementItemOtherIncomeAndExpenses = v.InferOutput<
  typeof IncomeStatementItemOtherIncomeAndExpensesSchema
>

export const IncomeStatementItemTaxesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        tax_provision: v.pipe(
          v.number(),
          v.description('Tax provision'),
          v.metadata({ examples: [16741000000] }),
        ),
        tax_effect_of_unusual_items: v.pipe(
          v.number(),
          v.description('Tax effect of unusual items'),
          v.metadata({ examples: [0] }),
        ),
        tax_rate_for_calculations: v.pipe(
          v.number(),
          v.description('Tax rate for calculations'),
          v.metadata({ examples: [0.147] }),
        ),
        other_taxes: v.pipe(
          v.number(),
          v.description('Other taxes'),
          v.metadata({ examples: [0] }),
        ),
      }),
    ),
    v.description('Taxes information'),
  ),
  v.metadata({ ref: 'IncomeStatementItem_taxes' }),
)

export type IncomeStatementItemTaxes = v.InferOutput<typeof IncomeStatementItemTaxesSchema>

export const IncomeStatementItemDepreciationAndAmortizationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        depreciation_amortization_depletion: v.pipe(
          v.number(),
          v.description('Depreciation amortization depletion'),
          v.metadata({ examples: [129188000000] }),
        ),
        amortization_of_intangibles: v.pipe(
          v.number(),
          v.description('Amortization of intangibles'),
          v.metadata({ examples: [129188000000] }),
        ),
        depreciation: v.pipe(
          v.number(),
          v.description('Depreciation'),
          v.metadata({ examples: [129188000000] }),
        ),
        amortization: v.pipe(
          v.number(),
          v.description('Amortization'),
          v.metadata({ examples: [129188000000] }),
        ),
        depletion: v.pipe(
          v.number(),
          v.description('Depletion'),
          v.metadata({ examples: [129188000000] }),
        ),
        depreciation_and_amortization_in_income_statement: v.pipe(
          v.number(),
          v.description('Depreciation and amortization in income statement'),
          v.metadata({ examples: [129188000000] }),
        ),
      }),
    ),
    v.description('Depreciation and amortization information'),
  ),
  v.metadata({ ref: 'IncomeStatementItem_depreciation_and_amortization' }),
)

export type IncomeStatementItemDepreciationAndAmortization = v.InferOutput<
  typeof IncomeStatementItemDepreciationAndAmortizationSchema
>

export const IncomeStatementItemEbitdaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ebitda_value: v.pipe(
          v.number(),
          v.description('EBITDA value'),
          v.metadata({ examples: [129188000000] }),
        ),
        normalized_ebitda_value: v.pipe(
          v.number(),
          v.description('Normalized EBITDA value'),
          v.metadata({ examples: [129188000000] }),
        ),
        ebit_value: v.pipe(
          v.number(),
          v.description('EBIT value'),
          v.metadata({ examples: [117669000000] }),
        ),
      }),
    ),
    v.description('EBITDA information'),
  ),
  v.metadata({ ref: 'IncomeStatementItem_ebitda' }),
)

export type IncomeStatementItemEbitda = v.InferOutput<typeof IncomeStatementItemEbitdaSchema>

export const IncomeStatementItemDividendsAndSharesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dividend_per_share: v.pipe(
          v.number(),
          v.description('Dividend per share'),
          v.metadata({ examples: [15812547000] }),
        ),
        diluted_average_shares: v.pipe(
          v.number(),
          v.description('Diluted average shares'),
          v.metadata({ examples: [15812547000] }),
        ),
        basic_average_shares: v.pipe(
          v.number(),
          v.description('Basic average shares'),
          v.metadata({ examples: [15744231000] }),
        ),
        preferred_stock_dividends: v.pipe(
          v.number(),
          v.description('Preferred stock dividends'),
          v.metadata({ examples: [15744231000] }),
        ),
        other_under_preferred_stock_dividend: v.pipe(
          v.number(),
          v.description('Other under preferred stock dividend'),
          v.metadata({ examples: [15744231000] }),
        ),
      }),
    ),
    v.description('Dividends and shares information'),
  ),
  v.metadata({ ref: 'IncomeStatementItem_dividends_and_shares' }),
)

export type IncomeStatementItemDividendsAndShares = v.InferOutput<
  typeof IncomeStatementItemDividendsAndSharesSchema
>

export const IncomeStatementItemUnusualItemsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        total_unusual_items: v.pipe(
          v.number(),
          v.description('Total unusual items'),
          v.metadata({ examples: [11519000000] }),
        ),
        total_unusual_items_excluding_goodwill: v.pipe(
          v.number(),
          v.description('Total unusual items excluding goodwill'),
          v.metadata({ examples: [11519000000] }),
        ),
      }),
    ),
    v.description('Unusual items information'),
  ),
  v.metadata({ ref: 'IncomeStatementItem_unusual_items' }),
)

export type IncomeStatementItemUnusualItems = v.InferOutput<
  typeof IncomeStatementItemUnusualItemsSchema
>

export const IncomeStatementItemDepreciationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        reconciled_depreciation: v.pipe(
          v.number(),
          v.description('Reconciled depreciation'),
          v.metadata({ examples: [11519000000] }),
        ),
      }),
    ),
    v.description('Depreciation information'),
  ),
  v.metadata({ ref: 'IncomeStatementItem_depreciation' }),
)

export type IncomeStatementItemDepreciation = v.InferOutput<
  typeof IncomeStatementItemDepreciationSchema
>

export const IncomeStatementItemPretaxIncomeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        pretax_income_value: v.pipe(
          v.number(),
          v.description('Pretax income value'),
          v.metadata({ examples: [113736000000] }),
        ),
      }),
    ),
    v.description('Pretax income information'),
  ),
  v.metadata({ ref: 'IncomeStatementItem_pretax_income' }),
)

export type IncomeStatementItemPretaxIncome = v.InferOutput<
  typeof IncomeStatementItemPretaxIncomeSchema
>

export const IncomeStatementItemSpecialIncomeChargesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        special_income_charges_value: v.pipe(
          v.number(),
          v.description('Special income charges value'),
          v.metadata({ examples: [113736000000] }),
        ),
      }),
    ),
    v.description('Special income charges information'),
  ),
  v.metadata({ ref: 'IncomeStatementItem_special_income_charges' }),
)

export type IncomeStatementItemSpecialIncomeCharges = v.InferOutput<
  typeof IncomeStatementItemSpecialIncomeChargesSchema
>

export const IncomeStatementItemSchema = v.pipe(
  v.pipe(
    v.object({
      fiscal_date: v.pipe(
        v.string(),
        v.description('Date of fiscal period ending'),
        v.metadata({ examples: ['2023-09-30'] }),
      ),
      year: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Fiscal year'),
        v.metadata({ examples: [2022] }),
      ),
      revenue: v.optional(IncomeStatementItemRevenueSchema),
      gross_profit: v.optional(IncomeStatementItemGrossProfitSchema),
      operating_income: v.optional(IncomeStatementItemOperatingIncomeSchema),
      net_income: v.optional(IncomeStatementItemNetIncomeSchema),
      earnings_per_share: v.optional(IncomeStatementItemEarningsPerShareSchema),
      expenses: v.optional(IncomeStatementItemExpensesSchema),
      interest_income_and_expense: v.optional(IncomeStatementItemInterestIncomeAndExpenseSchema),
      other_income_and_expenses: v.optional(IncomeStatementItemOtherIncomeAndExpensesSchema),
      taxes: v.optional(IncomeStatementItemTaxesSchema),
      depreciation_and_amortization: v.optional(
        IncomeStatementItemDepreciationAndAmortizationSchema,
      ),
      ebitda: v.optional(IncomeStatementItemEbitdaSchema),
      dividends_and_shares: v.optional(IncomeStatementItemDividendsAndSharesSchema),
      unusual_items: v.optional(IncomeStatementItemUnusualItemsSchema),
      depreciation: v.optional(IncomeStatementItemDepreciationSchema),
      pretax_income: v.optional(IncomeStatementItemPretaxIncomeSchema),
      special_income_charges: v.optional(IncomeStatementItemSpecialIncomeChargesSchema),
    }),
    v.description('IncomeStatementItem represents a single income statement record'),
  ),
  v.metadata({ ref: 'IncomeStatementItem' }),
)

export type IncomeStatementItem = v.InferOutput<typeof IncomeStatementItemSchema>

export const IndexSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        country: v.string(),
        currency: v.string(),
        exchange: v.string(),
        mic_code: v.string(),
        name: v.string(),
        symbol: v.string(),
      }),
    ),
    v.description('Indices info'),
  ),
  v.metadata({ ref: 'Index' }),
)

export type Index = v.InferOutput<typeof IndexSchema>

export const InstitutionalHolderItemSchema = v.pipe(
  v.object({
    entity_name: v.pipe(
      v.string(),
      v.description('Refers to the legal name of the institution'),
      v.metadata({ examples: ['Vanguard Group Inc'] }),
    ),
    date_reported: v.optional(
      v.pipe(
        v.string(),
        v.description('Refers to date reported'),
        v.metadata({ examples: ['2025-09-30'] }),
      ),
    ),
    shares: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Refers to the number of shares owned'),
        v.metadata({ examples: [1399427162] }),
      ),
    ),
    value: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Total value of shares owned, calculated by multiplying `shares` by the current price',
        ),
        v.metadata({ examples: [388536977757] }),
      ),
    ),
    percent_held: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Represents the percentage of shares outstanding that are owned by the financial institution',
        ),
        v.metadata({ examples: [0.0947] }),
      ),
    ),
  }),
  v.metadata({ ref: 'InstitutionalHolderItem' }),
)

export type InstitutionalHolderItem = v.InferOutput<typeof InstitutionalHolderItemSchema>

export const LastChangeResponseItemSchema = v.pipe(
  v.object({
    symbol: v.pipe(
      v.string(),
      v.description('Ticker of the company'),
      v.metadata({ examples: ['AAPL'] }),
    ),
    mic_code: v.pipe(
      v.string(),
      v.description('Market Identifier Code (MIC) under ISO 10383 standard'),
      v.metadata({ examples: ['XNAS'] }),
    ),
    last_change: v.pipe(
      v.string(),
      v.description('The date and time of last changes, in `2006-01-02 15:04:05` format'),
      v.metadata({ examples: ['2023-10-14 12:22:48'] }),
    ),
  }),
  v.metadata({ ref: 'LastChangeResponseItem' }),
)

export type LastChangeResponseItem = v.InferOutput<typeof LastChangeResponseItemSchema>

export const MarketMoversResponseValueSchema = v.pipe(
  v.object({
    symbol: v.pipe(
      v.string(),
      v.description('The exchange symbol ticker'),
      v.metadata({ examples: ['BSET'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The official name of the instrument'),
      v.metadata({ examples: ['Bassett Furniture Industries Inc'] }),
    ),
    exchange: v.optional(
      v.pipe(
        v.string(),
        v.description('Exchange where instrument is traded'),
        v.metadata({ examples: ['NASDAQ'] }),
      ),
    ),
    mic_code: v.optional(
      v.pipe(
        v.string(),
        v.description('Market identifier code (MIC) under ISO 10383 standard'),
        v.metadata({ examples: ['XNAS'] }),
      ),
    ),
    datetime: v.pipe(
      v.string(),
      v.description('The last updated datetime timestamp'),
      v.metadata({ examples: ['2023-10-01 12:00:00Z'] }),
    ),
    last: v.pipe(
      v.number(),
      v.description('The latest available price for the symbol today'),
      v.metadata({ examples: [17.25] }),
    ),
    high: v.pipe(
      v.number(),
      v.description('The highest price for the symbol today'),
      v.metadata({ examples: [18] }),
    ),
    low: v.pipe(
      v.number(),
      v.description('The lowest price for the symbol today'),
      v.metadata({ examples: [16.5] }),
    ),
    volume: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The trading volume of the symbol today'),
      v.metadata({ examples: [108297] }),
    ),
    change: v.pipe(
      v.number(),
      v.description('The value of the change since the previous day'),
      v.metadata({ examples: [3.31] }),
    ),
    percent_change: v.pipe(
      v.number(),
      v.description('The percentage change since the previous day'),
      v.metadata({ examples: [23.74462] }),
    ),
  }),
  v.metadata({ ref: 'MarketMoversResponseValue' }),
)

export type MarketMoversResponseValue = v.InferOutput<typeof MarketMoversResponseValueSchema>

export const MarketMoversResponseBodySchema = v.pipe(
  v.object({
    values: v.pipe(v.array(MarketMoversResponseValueSchema), v.description('Market movers list')),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'MarketMoversResponseBody' }),
)

export type MarketMoversResponseBody = v.InferOutput<typeof MarketMoversResponseBodySchema>

export const MarketStateResponseItemSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('The full name of exchange'),
      v.metadata({ examples: ['NYSE'] }),
    ),
    code: v.pipe(
      v.string(),
      v.description('Market identifier code (MIC) under ISO 10383 standard'),
      v.metadata({ examples: ['XNYS'] }),
    ),
    country: v.pipe(
      v.string(),
      v.description('Country where the exchange is located'),
      v.metadata({ examples: ['United States'] }),
    ),
    is_market_open: v.pipe(
      v.boolean(),
      v.description('Indicates if the market is currently open'),
      v.metadata({ examples: [true] }),
    ),
    time_after_open: v.pipe(
      v.string(),
      v.description(
        'Time after market opening in <code>HH:MM:SS</code> format; if currently closed - returns <code>00:00:00</code>',
      ),
      v.metadata({ examples: ['02:39:03'] }),
    ),
    time_to_open: v.pipe(
      v.string(),
      v.description(
        'Time to market opening in <code>HH:MM:SS</code> format; if currently open - returns <code>00:00:00</code>',
      ),
      v.metadata({ examples: ['00:00:00'] }),
    ),
    time_to_close: v.pipe(
      v.string(),
      v.description(
        'Time to market closing in <code>HH:MM:SS</code> format; if currently closed - returns <code>00:00:00</code>',
      ),
      v.metadata({ examples: ['05:20:57'] }),
    ),
  }),
  v.metadata({ ref: 'MarketStateResponseItem' }),
)

export type MarketStateResponseItem = v.InferOutput<typeof MarketStateResponseItemSchema>

export const MoneyMarketFundsListResponseListItemSchema = v.pipe(
  v.object({
    symbol: v.pipe(
      v.string(),
      v.description('Fund symbol (ISIN or ticker)'),
      v.metadata({ examples: ['IE00BK8M8M59'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Fund name'),
      v.metadata({ examples: ['BlackRock ICS Sterling Liquid Environmentally Aware Fund'] }),
    ),
    currency: v.optional(
      v.pipe(
        v.string(),
        v.description('Currency in which the fund is denominated'),
        v.metadata({ examples: ['GBP'] }),
      ),
    ),
    share_class: v.optional(
      v.pipe(v.string(), v.description('Share class'), v.metadata({ examples: ['Premier Dis'] })),
    ),
    fund_family: v.optional(
      v.pipe(
        v.string(),
        v.description('Investment company family that manages the fund'),
        v.metadata({ examples: ['BlackRock ICS'] }),
      ),
    ),
    fund_type: v.optional(
      v.pipe(
        v.string(),
        v.description('Type of fund'),
        v.metadata({ examples: ['Short-Term Variable NAV'] }),
      ),
    ),
    regulatory_structure: v.optional(
      v.pipe(
        v.string(),
        v.description('Regulatory structure'),
        v.metadata({ examples: ['UCITS'] }),
      ),
    ),
    domicile: v.optional(
      v.pipe(
        v.string(),
        v.description('Country of fund domicile (ISO 3166-1 alpha-2 code)'),
        v.metadata({ examples: ['IE'] }),
      ),
    ),
    issuing_company: v.optional(
      v.pipe(
        v.string(),
        v.description('Company that issues the fund'),
        v.metadata({ examples: ['BlackRock Asset Management Ireland Limited'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'MoneyMarketFundsListResponseListItem' }),
)

export type MoneyMarketFundsListResponseListItem = v.InferOutput<
  typeof MoneyMarketFundsListResponseListItemSchema
>

export const MoneyMarketFundsWorldResponseItemSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        symbol: v.pipe(
          v.string(),
          v.description('Fund symbol (ISIN or ticker)'),
          v.metadata({ examples: ['0P0001JPU9'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Fund name'),
          v.metadata({
            examples: [
              'BlackRock Institutional Cash Series Euro Ultra Short Bond Fund J (Acc) Shares',
            ],
          }),
        ),
        currency: v.pipe(
          v.string(),
          v.description('Currency in which the fund is denominated'),
          v.metadata({ examples: ['EUR'] }),
        ),
        share_class: v.pipe(
          v.string(),
          v.description('Share class'),
          v.metadata({ examples: ['Class J Acc'] }),
        ),
        fund_type: v.pipe(
          v.string(),
          v.description('Type of fund'),
          v.metadata({ examples: ['Standard Variable NAV'] }),
        ),
        total_fund_size_millions: v.pipe(
          v.number(),
          v.description('Total fund size in millions'),
          v.metadata({ examples: [6698.38961] }),
        ),
        daily_factor: v.pipe(
          v.number(),
          v.description('Daily distribution factor'),
          v.metadata({ examples: [0] }),
        ),
        daily_liquidity_pct_nav: v.pipe(
          v.number(),
          v.description('Daily liquid assets as a percentage of NAV'),
          v.metadata({ examples: [14.79] }),
        ),
        weekly_liquidity_pct_nav: v.pipe(
          v.number(),
          v.description('Weekly liquid assets as a percentage of NAV'),
          v.metadata({ examples: [21.27] }),
        ),
        wam_days: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Weighted average maturity in days'),
          v.metadata({ examples: [75] }),
        ),
        wal_days: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Weighted average life in days'),
          v.metadata({ examples: [233] }),
        ),
        daily_netflows: v.pipe(
          v.number(),
          v.description('Daily net flows'),
          v.metadata({ examples: [-1589284.92] }),
        ),
        as_of_date: v.pipe(
          v.string(),
          v.description('Date the snapshot data is as of'),
          v.metadata({ examples: ['2026-05-26'] }),
        ),
        fund_overview: v.pipe(
          v.string(),
          v.description('Fund overview text'),
          v.metadata({
            examples: [
              'The Fund aims to generate income and a reasonable degree of liquidity consistent with low volatility of capital through a portfolio of high credit quality fixed income securities and money market instruments. The investment manager takes into account environmental, social and governance criteria when selecting investments.',
            ],
          }),
        ),
        nav: v.pipe(v.number(), v.description('Net asset value')),
        yield_1m: v.pipe(
          v.number(),
          v.description('1-month yield'),
          v.metadata({ examples: [0.0023] }),
        ),
        yield_3m: v.pipe(
          v.number(),
          v.description('3-month yield'),
          v.metadata({ examples: [0.0062] }),
        ),
        yield_6m: v.pipe(
          v.number(),
          v.description('6-month yield'),
          v.metadata({ examples: [0.0114] }),
        ),
        yield_1y: v.pipe(
          v.number(),
          v.description('1-year yield'),
          v.metadata({ examples: [0.0226] }),
        ),
      }),
    ),
    v.description('Fund identity and screener metrics'),
  ),
  v.metadata({ ref: 'MoneyMarketFundsWorldResponseItem_summary' }),
)

export type MoneyMarketFundsWorldResponseItemSummary = v.InferOutput<
  typeof MoneyMarketFundsWorldResponseItemSummarySchema
>

export const MoneyMarketFundsWorldResponseItemSchema = v.pipe(
  v.object({
    summary: MoneyMarketFundsWorldResponseItemSummarySchema,
    key_facts: v.optional(
      v.pipe(
        v.record(v.string(), v.object({})),
        v.description('Key facts about the fund. Contents vary by fund and source document.'),
        v.metadata({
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
    ),
    risk_indicator: v.optional(
      v.pipe(
        v.record(v.string(), v.object({})),
        v.description('Risk indicator details. Contents vary by fund and source document.'),
        v.metadata({ examples: [{ label: 'Lower Risk', scale_max: 7, value: 1 }] }),
      ),
    ),
    key_risks: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Key risks of the fund. Contents vary by fund and source document.'),
        v.metadata({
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
    ),
  }),
  v.metadata({ ref: 'MoneyMarketFundsWorldResponseItem' }),
)

export type MoneyMarketFundsWorldResponseItem = v.InferOutput<
  typeof MoneyMarketFundsWorldResponseItemSchema
>

export const MutualFundsListResponseListItemSchema = v.pipe(
  v.object({
    symbol: v.pipe(
      v.string(),
      v.description('Fund symbol ticker'),
      v.metadata({ examples: ['0P0001LCQ3'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Fund name'),
      v.metadata({ examples: ['JNL Small Cap Index Fund (I)'] }),
    ),
    country: v.pipe(
      v.string(),
      v.description('Country of fund incorporation'),
      v.metadata({ examples: ['United States'] }),
    ),
    fund_family: v.pipe(
      v.string(),
      v.description('Investment company that manages the fund'),
      v.metadata({ examples: ['Jackson National'] }),
    ),
    fund_type: v.pipe(
      v.string(),
      v.description('Type of fund'),
      v.metadata({ examples: ['Small Blend'] }),
    ),
    performance_rating: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Performance rating from `0` to `5`'),
        v.metadata({ examples: [2] }),
      ),
    ),
    risk_rating: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Risk rating from `0` to `5`'),
        v.metadata({ examples: [4] }),
      ),
    ),
    currency: v.pipe(
      v.string(),
      v.description('Currency code in which the fund is denominated'),
      v.metadata({ examples: ['USD'] }),
    ),
    exchange: v.pipe(
      v.string(),
      v.description('Exchange name where the fund is listed'),
      v.metadata({ examples: ['OTC'] }),
    ),
    mic_code: v.pipe(
      v.string(),
      v.description('Market identifier code (MIC) under ISO 10383 standard'),
      v.metadata({ examples: ['OTCM'] }),
    ),
  }),
  v.metadata({ ref: 'MutualFundsListResponseListItem' }),
)

export type MutualFundsListResponseListItem = v.InferOutput<
  typeof MutualFundsListResponseListItemSchema
>

export const OptionSideSchema = v.pipe(
  v.partial(
    v.object({
      ask: v.number(),
      bid: v.number(),
      change: v.number(),
      contract_name: v.string(),
      implied_volatility: v.number(),
      in_the_money: v.boolean(),
      last_price: v.number(),
      last_trade_date: v.string(),
      open_interest: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      option_id: v.string(),
      percent_change: v.number(),
      strike: v.number(),
      volume: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'OptionSide' }),
)

export type OptionSide = v.InferOutput<typeof OptionSideSchema>

export const PressReleaseSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Press release unique identifier'),
      v.metadata({ examples: ['20251201SF35699'] }),
    ),
    datetime: v.pipe(
      v.string(),
      v.description('Press release date in ISO 8601 format'),
      v.metadata({ examples: ['2021-11-12T11:21:00+01:00'] }),
    ),
    title: v.pipe(
      v.string(),
      v.description('Press release title'),
      v.metadata({
        examples: [
          'NVIDIA and Synopsys Announce Strategic Partnership to Revolutionize Engineering and Design',
        ],
      }),
    ),
    body: v.pipe(
      v.string(),
      v.description('Press release body in html format'),
      v.metadata({
        examples: [
          '&lt;b&gt;Key Highlights&lt;/b&gt;&lt;ul&gt;&lt;li&gt;Multi-year collaboration spans NVIDIA CUDA accelerated computing, agentic and physical AI, and Omniverse digital twins to achieve simulation speed and scale previously unattainable through traditional CPU computing – opening new market opportunities across engineering.&lt;/li&gt;&lt;li&gt;To further adoption of GPU-accelerated engineering solutions, the companies will collaborate in engineering and marketing activities.&lt;/li&gt;&lt;li&gt;NVIDIA invested $2 billion in Synopsys common stock.&lt;/li&gt;&lt;/ul&gt;...',
        ],
      }),
    ),
    style: v.optional(
      v.pipe(
        v.string(),
        v.description('Custom style applied to the release'),
        v.metadata({ examples: ['/* Style Definitions */ ...'] }),
      ),
    ),
    language: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Press release language codes'),
        v.metadata({ examples: [['en', 'en-US']] }),
      ),
    ),
  }),
  v.metadata({ ref: 'PressRelease' }),
)

export type PressRelease = v.InferOutput<typeof PressReleaseSchema>

export const PressReleasePaginationSchema = v.pipe(
  v.pipe(
    v.object({
      current_page: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Current page number'),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of press releases per page'),
        v.metadata({ examples: [10] }),
      ),
    }),
    v.description(
      'PressReleasePagination describes the page a press releases response was taken from. It is both the\nupstream wire shape and the documented response block, so the two cannot drift apart.',
    ),
  ),
  v.metadata({ ref: 'PressReleasePagination' }),
)

export type PressReleasePagination = v.InferOutput<typeof PressReleasePaginationSchema>

export const GetMutualFundsWorld200ResponseMutualFundCompositionMajorMarketSectorsInnerSchema =
  v.pipe(
    v.partial(
      v.object({
        sector: v.pipe(
          v.string(),
          v.description('Sector category of a fund exposure'),
          v.metadata({ examples: ['Industrials'] }),
        ),
        weight: v.pipe(
          v.number(),
          v.description('Weight of a fund exposure in a sector'),
          v.metadata({ examples: [0.1742] }),
        ),
      }),
    ),
    v.metadata({
      ref: 'GetMutualFundsWorld_200_response_mutual_fund_composition_major_market_sectors_inner',
    }),
  )

export type GetMutualFundsWorld200ResponseMutualFundCompositionMajorMarketSectorsInner =
  v.InferOutput<
    typeof GetMutualFundsWorld200ResponseMutualFundCompositionMajorMarketSectorsInnerSchema
  >

export const GetMutualFundsWorld200ResponseMutualFundCompositionAssetAllocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cash: v.pipe(
          v.number(),
          v.description('Percentage of overall portfolio composition in cash'),
          v.metadata({ examples: [0.0043] }),
        ),
        stocks: v.pipe(
          v.number(),
          v.description('Percentage of overall portfolio composition in stocks'),
          v.metadata({ examples: [0.9956] }),
        ),
        preferred_stocks: v.pipe(
          v.number(),
          v.description('Percentage of overall portfolio composition in preferred stocks'),
          v.metadata({ examples: [0] }),
        ),
        convertables: v.pipe(
          v.number(),
          v.description('Percentage of overall portfolio composition in convertable securities'),
          v.metadata({ examples: [0] }),
        ),
        bonds: v.pipe(
          v.number(),
          v.description('Percentage of overall portfolio composition in bond'),
          v.metadata({ examples: [0] }),
        ),
        others: v.pipe(
          v.number(),
          v.description('Percentage of overall portfolio composition in other forms of holding'),
          v.metadata({ examples: [0] }),
        ),
      }),
    ),
    v.description(
      'Asset allocation of the fund by different asset classes and their respective weights',
    ),
  ),
  v.metadata({ ref: 'GetMutualFundsWorld_200_response_mutual_fund_composition_asset_allocation' }),
)

export type GetMutualFundsWorld200ResponseMutualFundCompositionAssetAllocation = v.InferOutput<
  typeof GetMutualFundsWorld200ResponseMutualFundCompositionAssetAllocationSchema
>

export const GetMutualFundsWorld200ResponseMutualFundCompositionTopHoldingsInnerSchema = v.pipe(
  v.partial(
    v.object({
      symbol: v.pipe(
        v.string(),
        v.description('Symbol ticker of a holding instrument'),
        v.metadata({ examples: ['BBWI'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of a holding instrument'),
        v.metadata({ examples: ['Bath & Body Works Inc'] }),
      ),
      exchange: v.pipe(
        v.string(),
        v.description('Exchange where instrument is traded'),
        v.metadata({ examples: ['NASDAQ'] }),
      ),
      mic_code: v.pipe(
        v.string(),
        v.description('Market Identifier Code (MIC) under ISO 10383 standard'),
        v.metadata({ examples: ['XNAS'] }),
      ),
      weight: v.pipe(
        v.number(),
        v.description('Weight of a holding instrument in overall portfolio composition'),
        v.metadata({ examples: [0.00624] }),
      ),
    }),
  ),
  v.metadata({
    ref: 'GetMutualFundsWorld_200_response_mutual_fund_composition_top_holdings_inner',
  }),
)

export type GetMutualFundsWorld200ResponseMutualFundCompositionTopHoldingsInner = v.InferOutput<
  typeof GetMutualFundsWorld200ResponseMutualFundCompositionTopHoldingsInnerSchema
>

export const GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownAverageMaturitySchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          fund: v.pipe(v.number(), v.description('Average maturity of bond holding of a fund')),
          category: v.pipe(
            v.number(),
            v.description('Average maturity of bond holding of funds in the same category'),
            v.metadata({ examples: [1.97] }),
          ),
        }),
      ),
      v.description('Average maturity of bond holdings for the fund and its category'),
    ),
    v.metadata({
      ref: 'GetMutualFundsWorld_200_response_mutual_fund_composition_bond_breakdown_average_maturity',
    }),
  )

export type GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownAverageMaturity =
  v.InferOutput<
    typeof GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownAverageMaturitySchema
  >

export const GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownAverageDurationSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          fund: v.pipe(v.number(), v.description('Average duration of bond holding of a fund')),
          category: v.pipe(
            v.number(),
            v.description('Average duration of bond holding of funds in the same category'),
            v.metadata({ examples: [1.64] }),
          ),
        }),
      ),
      v.description('Average duration of bond holdings for the fund and its category'),
    ),
    v.metadata({
      ref: 'GetMutualFundsWorld_200_response_mutual_fund_composition_bond_breakdown_average_duration',
    }),
  )

export type GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownAverageDuration =
  v.InferOutput<
    typeof GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownAverageDurationSchema
  >

export const GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownCreditQualityInnerSchema =
  v.pipe(
    v.partial(
      v.object({
        grade: v.pipe(
          v.string(),
          v.description('Rating of bond holding of a fund from AAA to below B'),
          v.metadata({ examples: ['U.S. Government'] }),
        ),
        weight: v.pipe(
          v.number(),
          v.description('Weight of bond holding in fund portfolio'),
          v.metadata({ examples: [0] }),
        ),
      }),
    ),
    v.metadata({
      ref: 'GetMutualFundsWorld_200_response_mutual_fund_composition_bond_breakdown_credit_quality_inner',
    }),
  )

export type GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownCreditQualityInner =
  v.InferOutput<
    typeof GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownCreditQualityInnerSchema
  >

export const GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        average_maturity:
          GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownAverageMaturitySchema,
        average_duration:
          GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownAverageDurationSchema,
        credit_quality: v.pipe(
          v.array(
            GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownCreditQualityInnerSchema,
          ),
          v.description(
            'Breakdown of the fund’s bond holdings by credit rating and their respective portfolio weights',
          ),
        ),
      }),
    ),
    v.description(
      'Breakdown of the fund’s bond holdings by maturity, duration, and credit quality',
    ),
  ),
  v.metadata({ ref: 'GetMutualFundsWorld_200_response_mutual_fund_composition_bond_breakdown' }),
)

export type GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdown = v.InferOutput<
  typeof GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownSchema
>

export const ResponseMutualFundWorldCompositionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        major_market_sectors: v.pipe(
          v.array(GetMutualFundsWorld200ResponseMutualFundCompositionMajorMarketSectorsInnerSchema),
          v.description(
            'Breakdown of the fund’s portfolio by major industry sectors and their respective weights',
          ),
        ),
        asset_allocation: GetMutualFundsWorld200ResponseMutualFundCompositionAssetAllocationSchema,
        top_holdings: v.pipe(
          v.array(GetMutualFundsWorld200ResponseMutualFundCompositionTopHoldingsInnerSchema),
          v.description(
            'Top holdings of the fund with their respective weights in the overall portfolio composition',
          ),
        ),
        bond_breakdown: GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownSchema,
      }),
    ),
    v.description('Mutual fund composition'),
  ),
  v.metadata({ ref: 'ResponseMutualFundWorldComposition' }),
)

export type ResponseMutualFundWorldComposition = v.InferOutput<
  typeof ResponseMutualFundWorldCompositionSchema
>

export const GetMutualFundsWorld200ResponseMutualFundPerformanceTrailingReturnsInnerSchema = v.pipe(
  v.partial(
    v.object({
      period: v.pipe(
        v.string(),
        v.description('Period of trailing returns'),
        v.metadata({ examples: ['ytd'] }),
      ),
      share_class_return: v.pipe(
        v.number(),
        v.description('Fund returns (%) generated over a given period'),
        v.metadata({ examples: [-0.02986] }),
      ),
      category_return: v.pipe(
        v.number(),
        v.description('Same category average returns (%) generated over a given period'),
        v.metadata({ examples: [0.2019] }),
      ),
      rank_in_category: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Rank of a fund in category by total returns'),
        v.metadata({ examples: [76] }),
      ),
    }),
  ),
  v.metadata({
    ref: 'GetMutualFundsWorld_200_response_mutual_fund_performance_trailing_returns_inner',
  }),
)

export type GetMutualFundsWorld200ResponseMutualFundPerformanceTrailingReturnsInner = v.InferOutput<
  typeof GetMutualFundsWorld200ResponseMutualFundPerformanceTrailingReturnsInnerSchema
>

export const GetMutualFundsWorld200ResponseMutualFundPerformanceAnnualTotalReturnsInnerSchema =
  v.pipe(
    v.partial(
      v.object({
        year: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Year of total returns'),
          v.metadata({ examples: [2024] }),
        ),
        share_class_return: v.pipe(
          v.number(),
          v.description('Fund total returns (%) generated over a given year'),
          v.metadata({ examples: [0.08546] }),
        ),
        category_return: v.pipe(
          v.number(),
          v.description('Same category average total returns (%) generated over a given year'),
          v.metadata({ examples: [0.1119] }),
        ),
      }),
    ),
    v.metadata({
      ref: 'GetMutualFundsWorld_200_response_mutual_fund_performance_annual_total_returns_inner',
    }),
  )

export type GetMutualFundsWorld200ResponseMutualFundPerformanceAnnualTotalReturnsInner =
  v.InferOutput<
    typeof GetMutualFundsWorld200ResponseMutualFundPerformanceAnnualTotalReturnsInnerSchema
  >

export const GetMutualFundsWorld200ResponseMutualFundPerformanceQuarterlyTotalReturnsInnerSchema =
  v.pipe(
    v.partial(
      v.object({
        year: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Year of a fund quarter return'),
          v.metadata({ examples: [2024] }),
        ),
        q1: v.pipe(
          v.number(),
          v.description('Total return (%) of a fund in the first quarter'),
          v.metadata({ examples: [0.02358] }),
        ),
        q2: v.pipe(
          v.number(),
          v.description('Total return (%) of a fund in the second quarter'),
          v.metadata({ examples: [-0.03071] }),
        ),
        q3: v.pipe(
          v.number(),
          v.description('Total return (%) of a fund in the third quarter'),
          v.metadata({ examples: [0.10099] }),
        ),
        q4: v.pipe(
          v.number(),
          v.description('Total return (%) of a fund in the fourth quarter'),
          v.metadata({ examples: [-0.00629] }),
        ),
      }),
    ),
    v.metadata({
      ref: 'GetMutualFundsWorld_200_response_mutual_fund_performance_quarterly_total_returns_inner',
    }),
  )

export type GetMutualFundsWorld200ResponseMutualFundPerformanceQuarterlyTotalReturnsInner =
  v.InferOutput<
    typeof GetMutualFundsWorld200ResponseMutualFundPerformanceQuarterlyTotalReturnsInnerSchema
  >

export const GetMutualFundsWorld200ResponseMutualFundPerformanceLoadAdjustedReturnInnerSchema =
  v.pipe(
    v.partial(
      v.object({
        period: v.pipe(
          v.string(),
          v.description('Period of a load adjusted return'),
          v.metadata({ examples: ['1_year'] }),
        ),
        return: v.pipe(
          v.number(),
          v.description(
            "Actual return (%) an investor sees after accounting for fees and sales charges are deducted from a mutual fund's performance",
          ),
          v.metadata({ examples: [0.06139] }),
        ),
      }),
    ),
    v.metadata({
      ref: 'GetMutualFundsWorld_200_response_mutual_fund_performance_load_adjusted_return_inner',
    }),
  )

export type GetMutualFundsWorld200ResponseMutualFundPerformanceLoadAdjustedReturnInner =
  v.InferOutput<
    typeof GetMutualFundsWorld200ResponseMutualFundPerformanceLoadAdjustedReturnInnerSchema
  >

export const ResponseMutualFundWorldPerformanceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        trailing_returns: v.pipe(
          v.array(GetMutualFundsWorld200ResponseMutualFundPerformanceTrailingReturnsInnerSchema),
          v.description('Trailing returns of the fund'),
        ),
        annual_total_returns: v.pipe(
          v.array(GetMutualFundsWorld200ResponseMutualFundPerformanceAnnualTotalReturnsInnerSchema),
          v.description('Annual total returns of the fund'),
        ),
        quarterly_total_returns: v.pipe(
          v.array(
            GetMutualFundsWorld200ResponseMutualFundPerformanceQuarterlyTotalReturnsInnerSchema,
          ),
          v.description('Quarterly total returns of the fund'),
        ),
        load_adjusted_return: v.pipe(
          v.array(GetMutualFundsWorld200ResponseMutualFundPerformanceLoadAdjustedReturnInnerSchema),
          v.description('Load adjusted return of the fund'),
        ),
      }),
    ),
    v.description('Detailed performance of a mutual fund'),
  ),
  v.metadata({ ref: 'ResponseMutualFundWorldPerformance' }),
)

export type ResponseMutualFundWorldPerformance = v.InferOutput<
  typeof ResponseMutualFundWorldPerformanceSchema
>

export const GetMutualFundsWorld200ResponseMutualFundPurchaseInfoExpensesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        expense_ratio_gross: v.pipe(
          v.number(),
          v.description('Cost of investing in a mutual fund'),
          v.metadata({ examples: [0.0022] }),
        ),
        expense_ratio_net: v.pipe(
          v.number(),
          v.description(
            "Percentage of mutual fund assets steered toward a fund's operating expenses and fund management fees",
          ),
          v.metadata({ examples: [0.001] }),
        ),
      }),
    ),
    v.description(
      'Costs associated with investing in the mutual fund, including gross and net expense ratios',
    ),
  ),
  v.metadata({ ref: 'GetMutualFundsWorld_200_response_mutual_fund_purchase_info_expenses' }),
)

export type GetMutualFundsWorld200ResponseMutualFundPurchaseInfoExpenses = v.InferOutput<
  typeof GetMutualFundsWorld200ResponseMutualFundPurchaseInfoExpensesSchema
>

export const GetMutualFundsWorld200ResponseMutualFundPurchaseInfoMinimumsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        initial_investment: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Investment minimum'),
          v.metadata({ examples: [0] }),
        ),
        additional_investment: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Minimum amount of additional investment'),
          v.metadata({ examples: [0] }),
        ),
        initial_ira_investment: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Investment minimum for IRA'),
        ),
        additional_ira_investment: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Minimum amount of additional investment for IRA'),
        ),
      }),
    ),
    v.description(
      'Minimum investment amounts required to purchase or add to the mutual fund, including IRA minimums',
    ),
  ),
  v.metadata({ ref: 'GetMutualFundsWorld_200_response_mutual_fund_purchase_info_minimums' }),
)

export type GetMutualFundsWorld200ResponseMutualFundPurchaseInfoMinimums = v.InferOutput<
  typeof GetMutualFundsWorld200ResponseMutualFundPurchaseInfoMinimumsSchema
>

export const GetMutualFundsWorld200ResponseMutualFundPurchaseInfoPricingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nav: v.pipe(
          v.number(),
          v.description('Net Asset Value: fund value minus liabilities'),
          v.metadata({ examples: [10.09] }),
        ),
        '12_month_low': v.pipe(
          v.number(),
          v.description('Lowest price of the fund over the last year'),
          v.metadata({ examples: [9.630000114441] }),
        ),
        '12_month_high': v.pipe(
          v.number(),
          v.description('Highest price of the fund over the last year'),
          v.metadata({ examples: [12.10000038147] }),
        ),
        last_month: v.pipe(
          v.number(),
          v.description('Fund price at the end of the last month'),
          v.metadata({ examples: [11.050000190735] }),
        ),
      }),
    ),
    v.description('Pricing information for the mutual fund'),
  ),
  v.metadata({ ref: 'GetMutualFundsWorld_200_response_mutual_fund_purchase_info_pricing' }),
)

export type GetMutualFundsWorld200ResponseMutualFundPurchaseInfoPricing = v.InferOutput<
  typeof GetMutualFundsWorld200ResponseMutualFundPurchaseInfoPricingSchema
>

export const ResponseMutualFundWorldPurchaseInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        expenses: GetMutualFundsWorld200ResponseMutualFundPurchaseInfoExpensesSchema,
        minimums: GetMutualFundsWorld200ResponseMutualFundPurchaseInfoMinimumsSchema,
        pricing: GetMutualFundsWorld200ResponseMutualFundPurchaseInfoPricingSchema,
        brokerages: v.pipe(
          v.array(v.string()),
          v.description('List of brokerages where mutual fund can be purchased'),
          v.metadata({ examples: [[]] }),
        ),
      }),
    ),
    v.description('Purchase information for the mutual fund'),
  ),
  v.metadata({ ref: 'ResponseMutualFundWorldPurchaseInfo' }),
)

export type ResponseMutualFundWorldPurchaseInfo = v.InferOutput<
  typeof ResponseMutualFundWorldPurchaseInfoSchema
>

export const ResponseMutualFundWorldRatingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        performance_rating: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Performance rating from 0 to 5'),
          v.metadata({ examples: [2] }),
        ),
        risk_rating: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Risk rating from 0 to 5'),
          v.metadata({ examples: [4] }),
        ),
        return_rating: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Return rating from 0 to 5'),
          v.metadata({ examples: [0] }),
        ),
      }),
    ),
    v.description('Ratings of a mutual fund'),
  ),
  v.metadata({ ref: 'ResponseMutualFundWorldRatings' }),
)

export type ResponseMutualFundWorldRatings = v.InferOutput<
  typeof ResponseMutualFundWorldRatingsSchema
>

export const GetMutualFundsWorld200ResponseMutualFundRiskVolatilityMeasuresInnerSchema = v.pipe(
  v.partial(
    v.object({
      period: v.pipe(
        v.string(),
        v.description('Period of a measure'),
        v.metadata({ examples: ['3_year'] }),
      ),
      alpha: v.pipe(
        v.number(),
        v.description('Alpha score of a fund'),
        v.metadata({ examples: [-9.12] }),
      ),
      alpha_category: v.pipe(
        v.number(),
        v.description("Average alpha score of a fund's category"),
        v.metadata({ examples: [-0.0939] }),
      ),
      beta: v.pipe(
        v.number(),
        v.description('Beta score of a fund'),
        v.metadata({ examples: [1] }),
      ),
      beta_category: v.pipe(
        v.number(),
        v.description("Average beta score of a fund's category"),
        v.metadata({ examples: [0.0126] }),
      ),
      mean_annual_return: v.pipe(
        v.number(),
        v.description('Mean annual return of a fund'),
        v.metadata({ examples: [0.45] }),
      ),
      mean_annual_return_category: v.pipe(
        v.number(),
        v.description("Average mean annual return of a fund's category"),
        v.metadata({ examples: [0.0117] }),
      ),
      r_squared: v.pipe(
        v.number(),
        v.description('R-squared metric of a fund'),
        v.metadata({ examples: [69] }),
      ),
      r_squared_category: v.pipe(
        v.number(),
        v.description("Average r-squared metric of a fund's category"),
        v.metadata({ examples: [0.8309] }),
      ),
      std: v.pipe(
        v.number(),
        v.description('Standard deviation of a fund'),
        v.metadata({ examples: [23.15] }),
      ),
      std_category: v.pipe(
        v.number(),
        v.description("Average standard deviation of a fund's category"),
        v.metadata({ examples: [0.2554] }),
      ),
      sharpe_ratio: v.pipe(
        v.number(),
        v.description('Sharpe ratio of a fund'),
        v.metadata({ examples: [0.04] }),
      ),
      sharpe_ratio_category: v.pipe(
        v.number(),
        v.description("Average sharpe ratio of a fund's category"),
        v.metadata({ examples: [0.005] }),
      ),
      treynor_ratio: v.pipe(
        v.number(),
        v.description('Treynor ratio of a fund'),
        v.metadata({ examples: [-1.41] }),
      ),
      treynor_ratio_category: v.pipe(
        v.number(),
        v.description("Average treynor ratio of a fund's category"),
        v.metadata({ examples: [0.0806] }),
      ),
    }),
  ),
  v.metadata({
    ref: 'GetMutualFundsWorld_200_response_mutual_fund_risk_volatility_measures_inner',
  }),
)

export type GetMutualFundsWorld200ResponseMutualFundRiskVolatilityMeasuresInner = v.InferOutput<
  typeof GetMutualFundsWorld200ResponseMutualFundRiskVolatilityMeasuresInnerSchema
>

export const GetMutualFundsWorld200ResponseMutualFundRiskValuationMetricsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        price_to_earnings: v.pipe(
          v.number(),
          v.description('Fund price to earnings metric'),
          v.metadata({ examples: [0.05695] }),
        ),
        price_to_earnings_category: v.pipe(
          v.number(),
          v.description('Average price to earnings metric of funds in the same category'),
          v.metadata({ examples: [20.63] }),
        ),
        price_to_book: v.pipe(
          v.number(),
          v.description('Fund price to book metric'),
          v.metadata({ examples: [0.55626] }),
        ),
        price_to_book_category: v.pipe(
          v.number(),
          v.description('Average price to book metric of funds in the same category'),
          v.metadata({ examples: [2.87] }),
        ),
        price_to_sales: v.pipe(
          v.number(),
          v.description('Fund price to sales metric'),
          v.metadata({ examples: [0.97803] }),
        ),
        price_to_sales_category: v.pipe(
          v.number(),
          v.description('Average price to sales metric of funds in the same category'),
          v.metadata({ examples: [1.34] }),
        ),
        price_to_cashflow: v.pipe(
          v.number(),
          v.description('Fund price to cashflow metric'),
          v.metadata({ examples: [0.10564] }),
        ),
        price_to_cashflow_category: v.pipe(
          v.number(),
          v.description('Average price to cashflow metric of funds in the same category'),
          v.metadata({ examples: [11.81] }),
        ),
        median_market_capitalization: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Median market capitalization of a fund'),
          v.metadata({ examples: [2965] }),
        ),
        median_market_capitalization_category: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Median market capitalization of funds in the same category'),
          v.metadata({ examples: [4925] }),
        ),
        '3_year_earnings_growth': v.pipe(
          v.number(),
          v.description('Earnings growth over the last three years'),
          v.metadata({ examples: [16.32] }),
        ),
        '3_year_earnings_growths_category': v.pipe(
          v.number(),
          v.description('Earnings growth over the last three years of funds in the same category'),
          v.metadata({ examples: [10.55] }),
        ),
      }),
    ),
    v.description('Valuation ratios and metrics of the fund and its category'),
  ),
  v.metadata({ ref: 'GetMutualFundsWorld_200_response_mutual_fund_risk_valuation_metrics' }),
)

export type GetMutualFundsWorld200ResponseMutualFundRiskValuationMetrics = v.InferOutput<
  typeof GetMutualFundsWorld200ResponseMutualFundRiskValuationMetricsSchema
>

export const ResponseMutualFundWorldRiskSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        volatility_measures: v.pipe(
          v.array(GetMutualFundsWorld200ResponseMutualFundRiskVolatilityMeasuresInnerSchema),
          v.description('Volatility statistics of the fund'),
        ),
        valuation_metrics: GetMutualFundsWorld200ResponseMutualFundRiskValuationMetricsSchema,
      }),
    ),
    v.description(
      'Risk and volatility statistics of the fund and its category over different periods',
    ),
  ),
  v.metadata({ ref: 'ResponseMutualFundWorldRisk' }),
)

export type ResponseMutualFundWorldRisk = v.InferOutput<typeof ResponseMutualFundWorldRiskSchema>

export const GetMutualFundsWorld200ResponseMutualFundSummaryPeopleInnerSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Manager name'),
        v.metadata({ examples: ['John Doe'] }),
      ),
      tenure_since: v.pipe(
        v.string(),
        v.description('Manager tenuring date'),
        v.metadata({ examples: ['2018-01-01'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetMutualFundsWorld_200_response_mutual_fund_summary_people_inner' }),
)

export type GetMutualFundsWorld200ResponseMutualFundSummaryPeopleInner = v.InferOutput<
  typeof GetMutualFundsWorld200ResponseMutualFundSummaryPeopleInnerSchema
>

export const ResponseMutualFundWorldSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        symbol: v.pipe(
          v.string(),
          v.description('All available fund types segmented by country'),
          v.metadata({ examples: ['0P0001LCQ3'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Fund name'),
          v.metadata({ examples: ['JNL Small Cap Index Fund (I)'] }),
        ),
        fund_family: v.pipe(
          v.string(),
          v.description('Investment company that manages the fund'),
          v.metadata({ examples: ['Jackson National'] }),
        ),
        fund_type: v.pipe(
          v.string(),
          v.description('Type of the fund'),
          v.metadata({ examples: ['Small Blend'] }),
        ),
        currency: v.pipe(
          v.string(),
          v.description('Currency of fund price'),
          v.metadata({ examples: ['USD'] }),
        ),
        share_class_inception_date: v.pipe(
          v.string(),
          v.description(
            'The date from which the fund started operations and the returns are calculated',
          ),
          v.metadata({ examples: ['2021-04-26'] }),
        ),
        ytd_return: v.pipe(
          v.number(),
          v.description(
            'Percentage of profit of the fund since the first trading day of the current calendar year',
          ),
          v.metadata({ examples: [-0.02986] }),
        ),
        expense_ratio_net: v.pipe(
          v.number(),
          v.description(
            "Percentage of mutual fund assets steered toward a fund's operating expenses and fund management fees",
          ),
          v.metadata({ examples: [0.001] }),
        ),
        yield: v.pipe(
          v.number(),
          v.description(
            "Income returned to its investors through interest and dividends generated by the fund's investments",
          ),
          v.metadata({ examples: [0] }),
        ),
        nav: v.pipe(
          v.number(),
          v.description('Net Asset Value: fund value minus liabilities'),
          v.metadata({ examples: [10.09] }),
        ),
        min_investment: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Investment minimum'),
          v.metadata({ examples: [0] }),
        ),
        turnover_rate: v.pipe(
          v.number(),
          v.description(
            'Percentage rate at which mutual fund replaces its holdings on investment every year',
          ),
          v.metadata({ examples: [0.32] }),
        ),
        net_assets: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Total assets of a fund minus its total liabilities'),
          v.metadata({ examples: [2400762112] }),
        ),
        overview: v.pipe(
          v.string(),
          v.description('Description of the fund'),
          v.metadata({
            examples: ['The fund invests, normally, at least 80% of its assets in the stocks...'],
          }),
        ),
        people: v.pipe(
          v.array(GetMutualFundsWorld200ResponseMutualFundSummaryPeopleInnerSchema),
          v.description('Information about the fund’s managers'),
        ),
      }),
    ),
    v.description('A brief summary of a mutual fund'),
  ),
  v.metadata({ ref: 'ResponseMutualFundWorldSummary' }),
)

export type ResponseMutualFundWorldSummary = v.InferOutput<
  typeof ResponseMutualFundWorldSummarySchema
>

export const GetMutualFundsWorld200ResponseMutualFundSustainabilityCorporateEsgPillarsSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          environmental: v.pipe(
            v.number(),
            v.description('ESG environmental score'),
            v.metadata({ examples: [3.73] }),
          ),
          social: v.pipe(
            v.number(),
            v.description('ESG social score'),
            v.metadata({ examples: [10.44] }),
          ),
          governance: v.pipe(
            v.number(),
            v.description('ESG governance score'),
            v.metadata({ examples: [7.86] }),
          ),
        }),
      ),
      v.description('Corporate ESG pillars'),
    ),
    v.metadata({
      ref: 'GetMutualFundsWorld_200_response_mutual_fund_sustainability_corporate_esg_pillars',
    }),
  )

export type GetMutualFundsWorld200ResponseMutualFundSustainabilityCorporateEsgPillars =
  v.InferOutput<
    typeof GetMutualFundsWorld200ResponseMutualFundSustainabilityCorporateEsgPillarsSchema
  >

export const ResponseMutualFundWorldSustainabilitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        score: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Sustainability score: asset-weighted average of normalized company-level ESG Scores for the covered holdings in the portfolio from `0` to `100`',
          ),
          v.metadata({ examples: [22] }),
        ),
        corporate_esg_pillars:
          GetMutualFundsWorld200ResponseMutualFundSustainabilityCorporateEsgPillarsSchema,
        sustainable_investment: v.pipe(
          v.boolean(),
          v.description(
            'Indication that the fund discloses in their prospectus that they employ socially responsible or ESG principles in their investment selection processes',
          ),
          v.metadata({ examples: [false] }),
        ),
        corporate_aum: v.pipe(
          v.number(),
          v.description('Percentage of AUM used to calculate sustainability score'),
          v.metadata({ examples: [0.99486] }),
        ),
      }),
    ),
    v.description(
      'Sustainability score and ESG (Environmental, Social, Governance) metrics for the fund',
    ),
  ),
  v.metadata({ ref: 'ResponseMutualFundWorldSustainability' }),
)

export type ResponseMutualFundWorldSustainability = v.InferOutput<
  typeof ResponseMutualFundWorldSustainabilitySchema
>

export const ResponseSanctionItemListSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('The sanction list name'),
      v.metadata({ examples: ['SDN List'] }),
    ),
    published_at: v.optional(
      v.pipe(
        v.string(),
        v.description('The sanction published date in the current sanctions list'),
        v.metadata({ examples: ['2024-10-30'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'ResponseSanctionItemList' }),
)

export type ResponseSanctionItemList = v.InferOutput<typeof ResponseSanctionItemListSchema>

export const ResponseSanctionItemSchema = v.pipe(
  v.object({
    source: v.pipe(
      v.string(),
      v.description('The sanction source'),
      v.metadata({ examples: ['ofac'] }),
    ),
    program: v.pipe(
      v.string(),
      v.description('The sanction program'),
      v.metadata({ examples: ['RUSSIA-EO14024'] }),
    ),
    notes: v.pipe(
      v.string(),
      v.description('Notes for the sanction'),
      v.metadata({ examples: ['Block'] }),
    ),
    lists: v.pipe(v.array(ResponseSanctionItemListSchema), v.description('Sanction lists')),
  }),
  v.metadata({ ref: 'ResponseSanctionItem' }),
)

export type ResponseSanctionItem = v.InferOutput<typeof ResponseSanctionItemSchema>

export const ResponseSanctionedEntitiySchema = v.pipe(
  v.object({
    symbol: v.pipe(
      v.string(),
      v.description('The instrument symbol ticker'),
      v.metadata({ examples: ['LOKESHMACH'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The instrument name'),
      v.metadata({ examples: ['Lokesh Machines Ltd.'] }),
    ),
    mic_code: v.pipe(
      v.string(),
      v.description('Market Identifier Code (MIC) under ISO 10383 standard'),
      v.metadata({ examples: ['NSE'] }),
    ),
    country: v.pipe(v.string(), v.description('Country name'), v.metadata({ examples: ['India'] })),
    sanction: ResponseSanctionItemSchema,
  }),
  v.metadata({ ref: 'ResponseSanctionedEntitiy' }),
)

export type ResponseSanctionedEntitiy = v.InferOutput<typeof ResponseSanctionedEntitiySchema>

export const SplitsCalendarResponseItemSchema = v.pipe(
  v.pipe(
    v.object({
      date: v.pipe(
        v.string(),
        v.description('Stands for the split date'),
        v.metadata({ examples: ['1987-06-16'] }),
      ),
      symbol: v.optional(
        v.pipe(
          v.string(),
          v.description('Ticker of the company'),
          v.metadata({ examples: ['AAPL'] }),
        ),
      ),
      mic_code: v.optional(
        v.pipe(
          v.string(),
          v.description('Market Identifier Code (MIC) under ISO 10383 standard'),
          v.metadata({ examples: ['XNGS'] }),
        ),
      ),
      exchange: v.optional(
        v.pipe(
          v.string(),
          v.description('Exchange name where the company is listed'),
          v.metadata({ examples: ['NASDAQ'] }),
        ),
      ),
      description: v.pipe(
        v.string(),
        v.description('Specification of the split event'),
        v.metadata({ examples: ['2-for-1 split'] }),
      ),
      ratio: v.pipe(
        v.number(),
        v.description(
          "The ratio by which the number of a company's outstanding shares of stock are increased following a stock split. For example, a `4-for-1 split` results in four times as many outstanding shares, with each share selling at one forth of its pre-split price",
        ),
        v.metadata({ examples: [0.5] }),
      ),
      from_factor: v.pipe(
        v.number(),
        v.description('From factor of the split'),
        v.metadata({ examples: [2] }),
      ),
      to_factor: v.pipe(
        v.number(),
        v.description('To factor of the split'),
        v.metadata({ examples: [1] }),
      ),
    }),
    v.description('List of stock splits'),
  ),
  v.metadata({ ref: 'SplitsCalendarResponseItem' }),
)

export type SplitsCalendarResponseItem = v.InferOutput<typeof SplitsCalendarResponseItemSchema>

export const StockExchangeSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ country: v.string(), name: v.string() })),
    v.description('Stock info'),
  ),
  v.metadata({ ref: 'StockExchange' }),
)

export type StockExchange = v.InferOutput<typeof StockExchangeSchema>

export const StocksResponseItemSchema = v.pipe(
  v.pipe(
    v.object({
      symbol: v.pipe(
        v.string(),
        v.description('Instrument symbol (ticker)'),
        v.metadata({ examples: ['AAPL'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Full name of instrument'),
        v.metadata({ examples: ['Apple Inc'] }),
      ),
      currency: v.pipe(
        v.string(),
        v.description('Currency of the instrument according to the ISO 4217 standard'),
        v.metadata({ examples: ['USD'] }),
      ),
      exchange: v.pipe(
        v.string(),
        v.description('Exchange where instrument is traded'),
        v.metadata({ examples: ['NASDAQ'] }),
      ),
      mic_code: v.pipe(
        v.string(),
        v.description('Market identifier code (MIC) under ISO 10383 standard'),
        v.metadata({ examples: ['XNGS'] }),
      ),
      country: v.pipe(
        v.string(),
        v.description('Country where exchange is located'),
        v.metadata({ examples: ['United States'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('Common issue type'),
        v.metadata({ examples: ['Common Stock'] }),
      ),
      figi_code: v.pipe(
        v.string(),
        v.description('Financial instrument global identifier (FIGI)'),
        v.metadata({ examples: ['BBG000B9Y5X2'] }),
      ),
      cfi_code: v.pipe(
        v.string(),
        v.description('Classification of Financial Instruments (CFI)'),
        v.metadata({ examples: ['ESVUFR'] }),
      ),
      isin: v.pipe(
        v.string(),
        v.description(
          'International securities identification number (ISIN). Available with the <a href="https://twelvedata.com/account/add-ons">ISIN Data add-on</a>.',
        ),
        v.metadata({ examples: ['US0378331005'] }),
      ),
      cusip: v.pipe(
        v.string(),
        v.description(
          'A unique nine-character alphanumeric code used to identify financial securities, ensuring accurate data retrieval for the specified asset. Available with the <a href="https://twelvedata.com/account/add-ons">CUSIP Data add-on</a>.',
        ),
        v.metadata({ examples: ['037833100'] }),
      ),
      access: v.optional(EtfResponseItemAccessSchema),
    }),
    v.description('StocksResponseItem represents details of a stock instrument'),
  ),
  v.metadata({ ref: 'StocksResponseItem' }),
)

export type StocksResponseItem = v.InferOutput<typeof StocksResponseItemSchema>

export const SymbolSearchResponseItemAccessSchema = v.pipe(
  v.pipe(
    v.object({
      global: v.pipe(
        v.string(),
        v.description('Level of access to the symbol'),
        v.metadata({ examples: ['Basic'] }),
      ),
      plan: v.pipe(
        v.string(),
        v.description('The individual plan name for the symbol'),
        v.metadata({ examples: ['Basic'] }),
      ),
      plan_business: v.pipe(
        v.string(),
        v.description('The business plan name for the symbol'),
        v.metadata({ examples: ['Basic'] }),
      ),
    }),
    v.description('Info on which plan symbol is available (displayed then `show_plan` is `true`)'),
  ),
  v.metadata({ ref: 'SymbolSearchResponseItemAccess' }),
)

export type SymbolSearchResponseItemAccess = v.InferOutput<
  typeof SymbolSearchResponseItemAccessSchema
>

export const SymbolSearchResponseItemSchema = v.pipe(
  v.pipe(
    v.object({
      symbol: v.pipe(
        v.string(),
        v.description('Ticker symbol of instrument'),
        v.metadata({ examples: ['AA'] }),
      ),
      instrument_name: v.pipe(
        v.string(),
        v.description('Name of exchange'),
        v.metadata({ examples: ['Alcoa Corp'] }),
      ),
      exchange: v.pipe(
        v.string(),
        v.description('Exchange where instrument is traded'),
        v.metadata({ examples: ['NYSE'] }),
      ),
      mic_code: v.pipe(
        v.string(),
        v.description('Market identifier code (MIC) under ISO 10383 standard'),
        v.metadata({ examples: ['XNYS'] }),
      ),
      exchange_timezone: v.pipe(
        v.string(),
        v.description('Time zone where exchange is located'),
        v.metadata({ examples: ['America/New_York'] }),
      ),
      instrument_type: v.pipe(
        v.string(),
        v.description('Type of instrument'),
        v.metadata({ examples: ['Common Stock'] }),
      ),
      country: v.pipe(
        v.string(),
        v.description('Country to which stock exchange belongs to'),
        v.metadata({ examples: ['United States'] }),
      ),
      currency: v.pipe(
        v.string(),
        v.description('Currency in which the instrument is traded'),
        v.metadata({ examples: ['USD'] }),
      ),
      access: v.optional(SymbolSearchResponseItemAccessSchema),
    }),
    v.description('SymbolSearchResponseItem represents details of a symbol search result'),
  ),
  v.metadata({ ref: 'SymbolSearchResponseItem' }),
)

export type SymbolSearchResponseItem = v.InferOutput<typeof SymbolSearchResponseItemSchema>

export const TechnicalIndicatorsResponseMacdOutputValueSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        default_color: v.pipe(
          v.string(),
          v.description('Suggested color for displaying returns hex color code'),
          v.metadata({ examples: ['#FF0000'] }),
        ),
        display: v.pipe(
          v.picklist(['line', 'histogram', 'candle', 'points']),
          v.description('How output value should be rendered'),
          v.metadata({ examples: ['line'] }),
        ),
        min_range: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('If output value has minimum bound'),
          v.metadata({ examples: [0] }),
        ),
        max_range: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('If output value has maximum bound'),
          v.metadata({ examples: [5] }),
        ),
      }),
    ),
    v.description(
      'Output parameter name. Example values: <code>ad</code>, <code>add</code>, <code>adxr</code>, <code>aroonosc</code>,  <code>macd</code>, <code>macd_signal</code>, <code>macd_hist</code>, etc',
    ),
  ),
  v.metadata({ ref: 'TechnicalIndicatorsResponseMacdOutputValue' }),
)

export type TechnicalIndicatorsResponseMacdOutputValue = v.InferOutput<
  typeof TechnicalIndicatorsResponseMacdOutputValueSchema
>

export const TechnicalIndicatorsResponseMacdOutputValuesSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ parameter_name: TechnicalIndicatorsResponseMacdOutputValueSchema })),
    v.description('An array of output values'),
  ),
  v.metadata({ ref: 'TechnicalIndicatorsResponseMacdOutputValues' }),
)

export type TechnicalIndicatorsResponseMacdOutputValues = v.InferOutput<
  typeof TechnicalIndicatorsResponseMacdOutputValuesSchema
>

export const TechnicalIndicatorsResponseMacdParameterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        default: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Specifies parameter value set by default'),
          v.metadata({ examples: [12] }),
        ),
        max_range: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('If the parameter has upper bound in order to ensure correct calculation'),
          v.metadata({ examples: [1] }),
        ),
        min_range: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('If the parameter has lower bound in order to ensure correct calculation'),
          v.metadata({ examples: [1] }),
        ),
        range: v.pipe(
          v.array(v.string()),
          v.description('An array of available parameter values'),
          v.metadata({ examples: [['open', 'high', 'low', 'close']] }),
        ),
        type: v.pipe(
          v.string(),
          v.description(
            'Type of parameter might be <code>string</code>, <code>int</code>, <code>float</code> or <code>array</code>',
          ),
          v.metadata({ examples: ['int'] }),
        ),
      }),
    ),
    v.description(
      'Input parameter name. Example values: <code>series_type</code>, <code>fast_period</code>, <code>slow_period</code>, <code>time_period</code>, <code>signal_period</code>',
    ),
  ),
  v.metadata({ ref: 'TechnicalIndicatorsResponseMacdParameter' }),
)

export type TechnicalIndicatorsResponseMacdParameter = v.InferOutput<
  typeof TechnicalIndicatorsResponseMacdParameterSchema
>

export const TechnicalIndicatorsResponseMacdParametersSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ parameter_name: TechnicalIndicatorsResponseMacdParameterSchema })),
    v.description('An array of input parameters for the indicator'),
  ),
  v.metadata({ ref: 'TechnicalIndicatorsResponseMacdParameters' }),
)

export type TechnicalIndicatorsResponseMacdParameters = v.InferOutput<
  typeof TechnicalIndicatorsResponseMacdParametersSchema
>

export const TechnicalIndicatorsResponseMacdTintingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        display: v.pipe(
          v.string(),
          v.description('How the tinting should be rendered'),
          v.metadata({ examples: ['fill'] }),
        ),
        color: v.pipe(
          v.string(),
          v.description('Hex color code for the tinting'),
          v.metadata({ examples: ['#FF0000'] }),
        ),
        transparency: v.pipe(
          v.number(),
          v.description('Transparency level, float value from <code>0</code> to <code>1</code>'),
          v.metadata({ examples: [0.5] }),
        ),
        lower_bound: v.pipe(
          v.object({}),
          v.description('Lower bound of tinting, can be a number or a return parameter name'),
          v.metadata({ examples: ['0'] }),
        ),
        upper_bound: v.pipe(
          v.object({}),
          v.description('Upper bound of tinting, can be a number or a return parameter name'),
          v.metadata({ examples: ['macd'] }),
        ),
      }),
    ),
    v.description('An array of tinting values used for proper indicator coloring'),
  ),
  v.metadata({ ref: 'TechnicalIndicatorsResponseMacdTinting' }),
)

export type TechnicalIndicatorsResponseMacdTinting = v.InferOutput<
  typeof TechnicalIndicatorsResponseMacdTintingSchema
>

export const TimeSeriesCrossItemSchema = v.pipe(
  v.pipe(
    v.object({
      datetime: v.pipe(
        v.string(),
        v.description(
          'Datetime at local exchange time referring to when the bar with specified interval was opened',
        ),
        v.metadata({ examples: ['2025-02-28 14:30:00'] }),
      ),
      open: v.pipe(
        v.string(),
        v.description('Price at the opening of the current bar'),
        v.metadata({ examples: ['0.0000081115665'] }),
      ),
      high: v.pipe(
        v.string(),
        v.description('Highest price which occurred during the current bar'),
        v.metadata({ examples: ['0.0000081273069'] }),
      ),
      low: v.pipe(
        v.string(),
        v.description('Lowest price which occurred during the current bar'),
        v.metadata({ examples: ['0.0000081088287'] }),
      ),
      close: v.pipe(
        v.string(),
        v.description('Close price at the end of the bar'),
        v.metadata({ examples: ['0.0000081268066'] }),
      ),
    }),
    v.description('TimeSeriesCrossItem represents a single data point in the time series'),
  ),
  v.metadata({ ref: 'TimeSeriesCrossItem' }),
)

export type TimeSeriesCrossItem = v.InferOutput<typeof TimeSeriesCrossItemSchema>

export const TimeSeriesItemSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime at local exchange time referring to when the bar with specified interval was opened.',
      ),
      v.metadata({ examples: ['2021-09-16 15:59:00'] }),
    ),
    open: v.pipe(
      v.string(),
      v.description('Price at the opening of current bar'),
      v.metadata({ examples: ['148.73500'] }),
    ),
    high: v.pipe(
      v.string(),
      v.description('Highest price which occurred during the current bar.'),
      v.metadata({ examples: ['148.86000'] }),
    ),
    low: v.pipe(
      v.string(),
      v.description('Lowest price which occurred during the current bar.'),
      v.metadata({ examples: ['148.73000'] }),
    ),
    close: v.pipe(
      v.string(),
      v.description('Close price at the end of the bar.'),
      v.metadata({ examples: ['148.85001'] }),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description('Trading volume which occurred during the current bar'),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'TimeSeriesItem' }),
)

export type TimeSeriesItem = v.InferOutput<typeof TimeSeriesItemSchema>

export const GetTimeSeriesAd200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['AD - Chaikin A/D Line'] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesAd_200_response_meta_indicator' }),
)

export type GetTimeSeriesAd200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesAd200ResponseMetaIndicatorSchema
>

export const TimeSeriesIndicatorMetaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        symbol: v.pipe(
          v.string(),
          v.description('The ticker symbol of an instrument for which data was requested.'),
          v.metadata({ examples: ['AAPL'] }),
        ),
        interval: v.pipe(
          v.string(),
          v.description('The time gap between consecutive data points.'),
          v.metadata({ examples: ['1min'] }),
        ),
        currency: v.pipe(
          v.string(),
          v.description('The currency of a traded instrument.'),
          v.metadata({ examples: ['USD'] }),
        ),
        exchange_timezone: v.pipe(
          v.string(),
          v.description('The timezone of the exchange where the instrument is traded.'),
          v.metadata({ examples: ['America/New_York'] }),
        ),
        exchange: v.pipe(
          v.string(),
          v.description('The exchange name where the instrument is traded.'),
          v.metadata({ examples: ['NASDAQ'] }),
        ),
        mic_code: v.pipe(
          v.string(),
          v.description(
            'The Market Identifier Code (MIC) of the exchange where the instrument is traded.',
          ),
          v.metadata({ examples: ['XNAS'] }),
        ),
        type: v.pipe(
          v.string(),
          v.description('The asset class to which the instrument belongs.'),
          v.metadata({ examples: ['Common Stock'] }),
        ),
      }),
    ),
    v.description('Common metadata fields for time series indicator responses'),
  ),
  v.metadata({ ref: 'TimeSeriesIndicatorMeta' }),
)

export type TimeSeriesIndicatorMeta = v.InferOutput<typeof TimeSeriesIndicatorMetaSchema>

export const GetTimeSeriesAd200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesAd200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesAd_200_response_meta' }),
)

export type GetTimeSeriesAd200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesAd200ResponseMetaSchema
>

export const GetTimeSeriesAd200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    ad: v.pipe(v.string(), v.description('AD value'), v.metadata({ examples: ['2262629.83773'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesAd_200_response_values_inner' }),
)

export type GetTimeSeriesAd200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesAd200ResponseValuesInnerSchema
>

export const GetTimeSeriesAd200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesAd200ResponseMetaSchema,
    values: v.array(GetTimeSeriesAd200ResponseValuesInnerSchema),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesAd_200_response' }),
)

export type GetTimeSeriesAd200Response = v.InferOutput<typeof GetTimeSeriesAd200ResponseSchema>

export const GetTimeSeriesAdd200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['ADD - Arithmetic Addition'] }),
      ),
      series_type_1: v.pipe(
        v.string(),
        v.description('Price type used as the first part of technical indicator'),
        v.metadata({ examples: ['open'] }),
      ),
      series_type_2: v.pipe(
        v.string(),
        v.description('Price type used as the second part of technical indicator'),
        v.metadata({ examples: ['close'] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesAdd_200_response_meta_indicator' }),
)

export type GetTimeSeriesAdd200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesAdd200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesAdd200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesAdd200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesAdd_200_response_meta' }),
)

export type GetTimeSeriesAdd200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesAdd200ResponseMetaSchema
>

export const GetTimeSeriesAdd200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    add: v.pipe(v.string(), v.description('Add value'), v.metadata({ examples: ['402.10798'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesAdd_200_response_values_inner' }),
)

export type GetTimeSeriesAdd200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesAdd200ResponseValuesInnerSchema
>

export const GetTimeSeriesAdd200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesAdd200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesAdd200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesAdd_200_response' }),
)

export type GetTimeSeriesAdd200Response = v.InferOutput<typeof GetTimeSeriesAdd200ResponseSchema>

export const GetTimeSeriesAdOsc200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['ADOSC - Chaikin A/D Oscillator'] }),
      ),
      fast_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of periods for fast moving average'),
        v.metadata({ examples: [12] }),
      ),
      slow_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of periods for slow moving average'),
        v.metadata({ examples: [26] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesAdOsc_200_response_meta_indicator' }),
)

export type GetTimeSeriesAdOsc200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesAdOsc200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesAdOsc200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesAdOsc200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesAdOsc_200_response_meta' }),
)

export type GetTimeSeriesAdOsc200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesAdOsc200ResponseMetaSchema
>

export const GetTimeSeriesAdOsc200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    adosc: v.pipe(
      v.string(),
      v.description('Adosc value'),
      v.metadata({ examples: ['-233315.15185'] }),
    ),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesAdOsc_200_response_values_inner' }),
)

export type GetTimeSeriesAdOsc200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesAdOsc200ResponseValuesInnerSchema
>

export const GetTimeSeriesAdOsc200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesAdOsc200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesAdOsc200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesAdOsc_200_response' }),
)

export type GetTimeSeriesAdOsc200Response = v.InferOutput<
  typeof GetTimeSeriesAdOsc200ResponseSchema
>

export const GetTimeSeriesAdx200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['ADX - Average Directional Index'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of periods to average over'),
        v.metadata({ examples: [14] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesAdx_200_response_meta_indicator' }),
)

export type GetTimeSeriesAdx200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesAdx200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesAdx200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesAdx200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesAdx_200_response_meta' }),
)

export type GetTimeSeriesAdx200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesAdx200ResponseMetaSchema
>

export const GetTimeSeriesAdx200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    adx: v.pipe(v.string(), v.description('ADX value'), v.metadata({ examples: ['49.22897'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesAdx_200_response_values_inner' }),
)

export type GetTimeSeriesAdx200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesAdx200ResponseValuesInnerSchema
>

export const GetTimeSeriesAdx200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesAdx200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesAdx200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesAdx_200_response' }),
)

export type GetTimeSeriesAdx200Response = v.InferOutput<typeof GetTimeSeriesAdx200ResponseSchema>

export const GetTimeSeriesAdxr200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['ADXR - Average Directional Movement Index Rating'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of periods to average over'),
        v.metadata({ examples: [14] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesAdxr_200_response_meta_indicator' }),
)

export type GetTimeSeriesAdxr200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesAdxr200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesAdxr200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesAdxr200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesAdxr_200_response_meta' }),
)

export type GetTimeSeriesAdxr200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesAdxr200ResponseMetaSchema
>

export const GetTimeSeriesAdxr200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    adxr: v.pipe(v.string(), v.description('Adxr value'), v.metadata({ examples: ['37.43665'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesAdxr_200_response_values_inner' }),
)

export type GetTimeSeriesAdxr200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesAdxr200ResponseValuesInnerSchema
>

export const GetTimeSeriesAdxr200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesAdxr200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesAdxr200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesAdxr_200_response' }),
)

export type GetTimeSeriesAdxr200Response = v.InferOutput<typeof GetTimeSeriesAdxr200ResponseSchema>

export const GetAnalystRatingsLight200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.object({
      symbol: v.pipe(
        v.string(),
        v.description('Symbol ticker of the instrument'),
        v.metadata({ examples: ['AAPL'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of the instrument'),
        v.metadata({ examples: ['Apple Inc'] }),
      ),
      currency: v.pipe(
        v.string(),
        v.description('Currency in which the instrument is traded'),
        v.metadata({ examples: ['USD'] }),
      ),
      exchange_timezone: v.pipe(
        v.string(),
        v.description('Timezone of the exchange'),
        v.metadata({ examples: ['America/New_York'] }),
      ),
      exchange: v.pipe(
        v.string(),
        v.description('Exchange where the instrument is traded'),
        v.metadata({ examples: ['NASDAQ'] }),
      ),
      mic_code: v.pipe(
        v.string(),
        v.description('Market identifier code (MIC) under ISO 10383 standard'),
        v.metadata({ examples: ['XNGS'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('Type of the instrument'),
        v.metadata({ examples: ['Common Stock'] }),
      ),
    }),
    v.description('Meta information about the instrument'),
  ),
  v.metadata({ ref: 'GetAnalystRatingsLight_200_response_meta' }),
)

export type GetAnalystRatingsLight200ResponseMeta = v.InferOutput<
  typeof GetAnalystRatingsLight200ResponseMetaSchema
>

export const GetAnalystRatingsLight200ResponseRatingsInnerSchema = v.pipe(
  v.object({
    date: v.pipe(
      v.string(),
      v.description('Date when the rating was released'),
      v.metadata({ examples: ['2022-08-19'] }),
    ),
    firm: v.pipe(
      v.string(),
      v.description('Firm that issued the ranking'),
      v.metadata({ examples: ['Keybanc'] }),
    ),
    rating_change: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Defines the action of the firm to ranking, could be `Maintains`, `Upgrade`, `Downgrade`, `Initiates` or `Reiterates`',
        ),
        v.metadata({ examples: ['Maintains'] }),
      ),
    ),
    rating_current: v.optional(
      v.pipe(
        v.string(),
        v.description("Current firm's ranking of the instrument"),
        v.metadata({ examples: ['Overweight'] }),
      ),
    ),
    rating_prior: v.optional(
      v.pipe(
        v.string(),
        v.description("Prior firm's ranking of the instrument"),
        v.metadata({ examples: ['Overweight'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetAnalystRatingsLight_200_response_ratings_inner' }),
)

export type GetAnalystRatingsLight200ResponseRatingsInner = v.InferOutput<
  typeof GetAnalystRatingsLight200ResponseRatingsInnerSchema
>

export const GetAnalystRatingsLight200ResponseSchema = v.pipe(
  v.object({
    meta: GetAnalystRatingsLight200ResponseMetaSchema,
    ratings: v.optional(
      v.pipe(
        v.array(GetAnalystRatingsLight200ResponseRatingsInnerSchema),
        v.description('List of analyst ratings'),
      ),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetAnalystRatingsLight_200_response' }),
)

export type GetAnalystRatingsLight200Response = v.InferOutput<
  typeof GetAnalystRatingsLight200ResponseSchema
>

export const GetAnalystRatingsUsEquities200ResponseRatingsInnerSchema = v.pipe(
  v.object({
    date: v.pipe(
      v.string(),
      v.description('Date when the rating was released'),
      v.metadata({ examples: ['2022-08-19'] }),
    ),
    firm: v.pipe(
      v.string(),
      v.description('Firm that issued the ranking'),
      v.metadata({ examples: ['Keybanc'] }),
    ),
    analyst_name: v.optional(
      v.pipe(
        v.string(),
        v.description('Name of an analyst'),
        v.metadata({ examples: ['Brandon Nispel'] }),
      ),
    ),
    rating_change: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Defines the action of the firm to ranking, could be `Maintains`, `Upgrade`, `Downgrade`, `Initiates`, `Reiterates`, `Assumes`, or `Reinstates`',
        ),
        v.metadata({ examples: ['Maintains'] }),
      ),
    ),
    rating_current: v.optional(
      v.pipe(
        v.string(),
        v.description("Current firm's ranking of the instrument"),
        v.metadata({ examples: ['Overweight'] }),
      ),
    ),
    rating_prior: v.optional(
      v.pipe(
        v.string(),
        v.description("Prior firm's ranking of the instrument"),
        v.metadata({ examples: ['Overweight'] }),
      ),
    ),
    time: v.optional(
      v.pipe(
        v.string(),
        v.description('Time when the rating was released or updated'),
        v.metadata({ examples: ['08:29:48'] }),
      ),
    ),
    action_price_target: v.optional(
      v.pipe(
        v.string(),
        v.description('Action that firm took towards target price'),
        v.metadata({ examples: ['Raises'] }),
      ),
    ),
    price_target_current: v.optional(
      v.pipe(
        v.number(),
        v.description("Current firm's price target for the instrument"),
        v.metadata({ examples: [185.14] }),
      ),
    ),
    price_target_prior: v.optional(
      v.pipe(
        v.number(),
        v.description("Prior firm's price target for the instrument"),
        v.metadata({ examples: [177.01] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetAnalystRatingsUsEquities_200_response_ratings_inner' }),
)

export type GetAnalystRatingsUsEquities200ResponseRatingsInner = v.InferOutput<
  typeof GetAnalystRatingsUsEquities200ResponseRatingsInnerSchema
>

export const GetAnalystRatingsUsEquities200ResponseSchema = v.pipe(
  v.object({
    meta: GetAnalystRatingsLight200ResponseMetaSchema,
    ratings: v.optional(
      v.pipe(
        v.array(GetAnalystRatingsUsEquities200ResponseRatingsInnerSchema),
        v.description('List of analyst ratings'),
      ),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetAnalystRatingsUsEquities_200_response' }),
)

export type GetAnalystRatingsUsEquities200Response = v.InferOutput<
  typeof GetAnalystRatingsUsEquities200ResponseSchema
>

export const GetApiUsage200ResponseSchema = v.pipe(
  v.object({
    timestamp: v.pipe(
      v.string(),
      v.description('Current timestamp in UTC timezone'),
      v.metadata({ examples: ['2025-05-07 11:10:12'] }),
    ),
    current_usage: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Number of requests made in last minute'),
      v.metadata({ examples: [3] }),
    ),
    plan_limit: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Your personal API limit (requests/minute) depending on the plan'),
      v.metadata({ examples: [8] }),
    ),
    daily_usage: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'API credits used today, counted from midnight UTC. Returned only on the Basic plan; paid plans have no daily limit.',
        ),
        v.metadata({ examples: [120] }),
      ),
    ),
    plan_daily_limit: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Daily cap of API credits. Returned only on the Basic plan, where it is 800; paid plans have no daily limit.',
        ),
        v.metadata({ examples: [800] }),
      ),
    ),
    plan_category: v.optional(
      v.pipe(v.string(), v.description('Plan category name'), v.metadata({ examples: ['basic'] })),
    ),
  }),
  v.metadata({ ref: 'GetApiUsage_200_response' }),
)

export type GetApiUsage200Response = v.InferOutput<typeof GetApiUsage200ResponseSchema>

export const GetTimeSeriesApo200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['APO - Absolute Price Oscillator'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
      fast_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of periods for fast moving average'),
        v.metadata({ examples: [12] }),
      ),
      slow_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of periods for slow moving average'),
        v.metadata({ examples: [26] }),
      ),
      ma_type: v.pipe(
        v.string(),
        v.description('Type of moving average used'),
        v.metadata({ examples: ['SMA'] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesApo_200_response_meta_indicator' }),
)

export type GetTimeSeriesApo200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesApo200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesApo200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesApo200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesApo_200_response_meta' }),
)

export type GetTimeSeriesApo200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesApo200ResponseMetaSchema
>

export const GetTimeSeriesApo200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    apo: v.pipe(v.string(), v.description('APO value'), v.metadata({ examples: ['-0.54508'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesApo_200_response_values_inner' }),
)

export type GetTimeSeriesApo200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesApo200ResponseValuesInnerSchema
>

export const GetTimeSeriesApo200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesApo200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesApo200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesApo_200_response' }),
)

export type GetTimeSeriesApo200Response = v.InferOutput<typeof GetTimeSeriesApo200ResponseSchema>

export const GetTimeSeriesAroon200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['AROON - Aroon Indicator'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of periods to average over'),
        v.metadata({ examples: [14] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesAroon_200_response_meta_indicator' }),
)

export type GetTimeSeriesAroon200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesAroon200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesAroon200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesAroon200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesAroon_200_response_meta' }),
)

export type GetTimeSeriesAroon200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesAroon200ResponseMetaSchema
>

export const GetTimeSeriesAroon200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    aroon_down: v.pipe(
      v.string(),
      v.description('Aroon down value'),
      v.metadata({ examples: ['92.85714'] }),
    ),
    aroon_up: v.pipe(
      v.string(),
      v.description('Aroon up value'),
      v.metadata({ examples: ['0.0'] }),
    ),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesAroon_200_response_values_inner' }),
)

export type GetTimeSeriesAroon200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesAroon200ResponseValuesInnerSchema
>

export const GetTimeSeriesAroon200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesAroon200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesAroon200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesAroon_200_response' }),
)

export type GetTimeSeriesAroon200Response = v.InferOutput<
  typeof GetTimeSeriesAroon200ResponseSchema
>

export const GetTimeSeriesAroonOsc200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['AROONOSC - Aroon Oscillator'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of periods to average over'),
        v.metadata({ examples: [14] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesAroonOsc_200_response_meta_indicator' }),
)

export type GetTimeSeriesAroonOsc200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesAroonOsc200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesAroonOsc200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesAroonOsc200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesAroonOsc_200_response_meta' }),
)

export type GetTimeSeriesAroonOsc200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesAroonOsc200ResponseMetaSchema
>

export const GetTimeSeriesAroonOsc200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    aroonosc: v.pipe(
      v.string(),
      v.description('Aroon oscillator value'),
      v.metadata({ examples: ['-92.85714'] }),
    ),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesAroonOsc_200_response_values_inner' }),
)

export type GetTimeSeriesAroonOsc200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesAroonOsc200ResponseValuesInnerSchema
>

export const GetTimeSeriesAroonOsc200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesAroonOsc200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesAroonOsc200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesAroonOsc_200_response' }),
)

export type GetTimeSeriesAroonOsc200Response = v.InferOutput<
  typeof GetTimeSeriesAroonOsc200ResponseSchema
>

export const GetTimeSeriesAtr200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['ATR - Average True Range'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of periods to average over'),
        v.metadata({ examples: [14] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesAtr_200_response_meta_indicator' }),
)

export type GetTimeSeriesAtr200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesAtr200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesAtr200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesAtr200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesAtr_200_response_meta' }),
)

export type GetTimeSeriesAtr200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesAtr200ResponseMetaSchema
>

export const GetTimeSeriesAtr200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    atr: v.pipe(v.string(), v.description('ATR value'), v.metadata({ examples: ['0.19828'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesAtr_200_response_values_inner' }),
)

export type GetTimeSeriesAtr200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesAtr200ResponseValuesInnerSchema
>

export const GetTimeSeriesAtr200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesAtr200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesAtr200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesAtr_200_response' }),
)

export type GetTimeSeriesAtr200Response = v.InferOutput<typeof GetTimeSeriesAtr200ResponseSchema>

export const GetTimeSeriesAvg200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['AVG - Average'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of periods to average over'),
        v.metadata({ examples: [9] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesAvg_200_response_meta_indicator' }),
)

export type GetTimeSeriesAvg200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesAvg200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesAvg200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesAvg200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesAvg_200_response_meta' }),
)

export type GetTimeSeriesAvg200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesAvg200ResponseMetaSchema
>

export const GetTimeSeriesAvg200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    avg: v.pipe(v.string(), v.description('Avg value'), v.metadata({ examples: ['201.53871'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesAvg_200_response_values_inner' }),
)

export type GetTimeSeriesAvg200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesAvg200ResponseValuesInnerSchema
>

export const GetTimeSeriesAvg200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesAvg200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesAvg200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesAvg_200_response' }),
)

export type GetTimeSeriesAvg200Response = v.InferOutput<typeof GetTimeSeriesAvg200ResponseSchema>

export const GetTimeSeriesAvgPrice200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['AVGPRICE - Average Price'] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesAvgPrice_200_response_meta_indicator' }),
)

export type GetTimeSeriesAvgPrice200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesAvgPrice200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesAvgPrice200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesAvgPrice200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesAvgPrice_200_response_meta' }),
)

export type GetTimeSeriesAvgPrice200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesAvgPrice200ResponseMetaSchema
>

export const GetTimeSeriesAvgPrice200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    avgprice: v.pipe(
      v.string(),
      v.description('Avgprice value'),
      v.metadata({ examples: ['201.02449'] }),
    ),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesAvgPrice_200_response_values_inner' }),
)

export type GetTimeSeriesAvgPrice200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesAvgPrice200ResponseValuesInnerSchema
>

export const GetTimeSeriesAvgPrice200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesAvgPrice200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesAvgPrice200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesAvgPrice_200_response' }),
)

export type GetTimeSeriesAvgPrice200Response = v.InferOutput<
  typeof GetTimeSeriesAvgPrice200ResponseSchema
>

export const GetBalanceSheet200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.object({
      symbol: v.pipe(
        v.string(),
        v.description('Ticker symbol of instrument'),
        v.metadata({ examples: ['AAPL'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of the company'),
        v.metadata({ examples: ['Apple Inc'] }),
      ),
      currency: v.pipe(
        v.string(),
        v.description('Currency of the balance sheet according to the ISO 4217 standard'),
        v.metadata({ examples: ['USD'] }),
      ),
      exchange: v.pipe(
        v.string(),
        v.description('Exchange where instrument is traded'),
        v.metadata({ examples: ['NASDAQ'] }),
      ),
      mic_code: v.pipe(
        v.string(),
        v.description('Market identifier code (MIC) under ISO 10383 standard'),
        v.metadata({ examples: ['XNAS'] }),
      ),
      exchange_timezone: v.pipe(
        v.string(),
        v.description('Exchange timezone'),
        v.metadata({ examples: ['America/New_York'] }),
      ),
      period: v.pipe(
        v.string(),
        v.description('Values can be annual or quarterly'),
        v.metadata({ examples: ['Quarterly'] }),
      ),
    }),
    v.description('Metadata about the balance sheet'),
  ),
  v.metadata({ ref: 'GetBalanceSheet_200_response_meta' }),
)

export type GetBalanceSheet200ResponseMeta = v.InferOutput<
  typeof GetBalanceSheet200ResponseMetaSchema
>

export const GetBalanceSheet200ResponseBalanceSheetInnerAssetsCurrentAssetsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cash: v.pipe(
          v.number(),
          v.description('Cash includes currency, bank accounts, and undeposited checks'),
          v.metadata({ examples: [17305000000] }),
        ),
        cash_equivalents: v.pipe(
          v.number(),
          v.description(
            'Represents cash equivalents that have high credit quality and are highly liquid',
          ),
          v.metadata({ examples: [17635000000] }),
        ),
        cash_and_cash_equivalents: v.pipe(
          v.number(),
          v.description(
            "Combined value of cash and cash equivalents when company doesn't report a breakdown",
          ),
          v.metadata({ examples: [34940000000] }),
        ),
        other_short_term_investments: v.pipe(
          v.number(),
          v.description('Represents other short term investments'),
          v.metadata({ examples: [27699000000] }),
        ),
        accounts_receivable: v.pipe(
          v.number(),
          v.description(
            'Represents the balance of money due to a firm for goods or services delivered or used but not yet paid for by customers',
          ),
          v.metadata({ examples: [26278000000] }),
        ),
        other_receivables: v.pipe(
          v.number(),
          v.description('Represents other receivables'),
          v.metadata({ examples: [25228000000] }),
        ),
        inventory: v.pipe(
          v.number(),
          v.description(
            'Represents the goods available for sale and raw materials used to produce goods available for sale',
          ),
          v.metadata({ examples: [6580000000] }),
        ),
        prepaid_assets: v.pipe(
          v.number(),
          v.description(
            'Represents expense that has already been paid for, but which has not yet been consumed',
          ),
          v.metadata({ examples: [0] }),
        ),
        restricted_cash: v.pipe(
          v.number(),
          v.description(
            'Represents money that is held for a specific purpose and thus not available to the company for immediate or general business use',
          ),
          v.metadata({ examples: [0] }),
        ),
        assets_held_for_sale: v.pipe(
          v.number(),
          v.description('Represents assets which company plans to sell'),
          v.metadata({ examples: [0] }),
        ),
        hedging_assets: v.pipe(
          v.number(),
          v.description('Represents money that is spent on hedging assets'),
          v.metadata({ examples: [0] }),
        ),
        other_current_assets: v.pipe(
          v.number(),
          v.description('Represents other current assets'),
          v.metadata({ examples: [14111000000] }),
        ),
        total_current_assets: v.pipe(
          v.number(),
          v.description('All current assets values in a total'),
          v.metadata({ examples: [134836000000] }),
        ),
      }),
    ),
    v.description('Current assets section'),
  ),
  v.metadata({ ref: 'GetBalanceSheet_200_response_balance_sheet_inner_assets_current_assets' }),
)

export type GetBalanceSheet200ResponseBalanceSheetInnerAssetsCurrentAssets = v.InferOutput<
  typeof GetBalanceSheet200ResponseBalanceSheetInnerAssetsCurrentAssetsSchema
>

export const GetBalanceSheet200ResponseBalanceSheetInnerAssetsNonCurrentAssetsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        properties: v.pipe(
          v.number(),
          v.description('Represents property owned'),
          v.metadata({ examples: [0] }),
        ),
        land_and_improvements: v.pipe(
          v.number(),
          v.description('Represents land and improvements owned'),
          v.metadata({ examples: [20041000000] }),
        ),
        machinery_furniture_equipment: v.pipe(
          v.number(),
          v.description('Represents office equipment, furniture, and vehicles owned'),
          v.metadata({ examples: [78659000000] }),
        ),
        construction_in_progress: v.pipe(
          v.number(),
          v.description('Represents the cost of construction work, which is not yet completed'),
          v.metadata({ examples: [0] }),
        ),
        leases: v.pipe(
          v.number(),
          v.description('Represents operating and financial leases'),
          v.metadata({ examples: [11023000000] }),
        ),
        accumulated_depreciation: v.pipe(
          v.number(),
          v.description(
            'Represents the cumulative depreciation of an asset that has been recorded',
          ),
          v.metadata({ examples: [-70283000000] }),
        ),
        goodwill: v.pipe(
          v.number(),
          v.description(
            'Represents the value of a brand name, solid customer base, good customer relations, good employee relations, and proprietary technology',
          ),
          v.metadata({ examples: [0] }),
        ),
        investment_properties: v.pipe(
          v.number(),
          v.description(
            'Represents real estate property purchased with the intention of earning a return on the investment',
          ),
          v.metadata({ examples: [0] }),
        ),
        financial_assets: v.pipe(
          v.number(),
          v.description(
            'Represents liquid asset that gets its value from a contractual right or ownership claim',
          ),
          v.metadata({ examples: [0] }),
        ),
        intangible_assets: v.pipe(
          v.number(),
          v.description('Represents the patents, trademarks, and other intellectual properties'),
          v.metadata({ examples: [0] }),
        ),
        investments_and_advances: v.pipe(
          v.number(),
          v.description('Represents available for sale financial securities'),
          v.metadata({ examples: [127877000000] }),
        ),
        other_non_current_assets: v.pipe(
          v.number(),
          v.description('Represents other long-term assets'),
          v.metadata({ examples: [48849000000] }),
        ),
        total_non_current_assets: v.pipe(
          v.number(),
          v.description('All long-term assets values in total'),
          v.metadata({ examples: [216166000000] }),
        ),
      }),
    ),
    v.description('Non-current assets section'),
  ),
  v.metadata({ ref: 'GetBalanceSheet_200_response_balance_sheet_inner_assets_non_current_assets' }),
)

export type GetBalanceSheet200ResponseBalanceSheetInnerAssetsNonCurrentAssets = v.InferOutput<
  typeof GetBalanceSheet200ResponseBalanceSheetInnerAssetsNonCurrentAssetsSchema
>

export const GetBalanceSheet200ResponseBalanceSheetInnerAssetsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        current_assets: GetBalanceSheet200ResponseBalanceSheetInnerAssetsCurrentAssetsSchema,
        non_current_assets: GetBalanceSheet200ResponseBalanceSheetInnerAssetsNonCurrentAssetsSchema,
        total_assets: v.pipe(
          v.number(),
          v.description('The sum of total_current_assets + total_non_current_assets'),
          v.metadata({ examples: [351002000000] }),
        ),
      }),
    ),
    v.description('Assets section of the balance sheet'),
  ),
  v.metadata({ ref: 'GetBalanceSheet_200_response_balance_sheet_inner_assets' }),
)

export type GetBalanceSheet200ResponseBalanceSheetInnerAssets = v.InferOutput<
  typeof GetBalanceSheet200ResponseBalanceSheetInnerAssetsSchema
>

export const GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesCurrentLiabilitiesSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          accounts_payable: v.pipe(
            v.number(),
            v.description(
              'Refers to an account within the general ledger that represents an obligation to pay off a short-term debt to creditors or suppliers',
            ),
            v.metadata({ examples: [54763000000] }),
          ),
          accrued_expenses: v.pipe(
            v.number(),
            v.description(
              'Represents payments that a company is obligated to pay in the future for which goods and services have already been delivered',
            ),
            v.metadata({ examples: [0] }),
          ),
          short_term_debt: v.pipe(
            v.number(),
            v.description('Represents current debt and capital lease obligations'),
            v.metadata({ examples: [15613000000] }),
          ),
          deferred_revenue: v.pipe(
            v.number(),
            v.description(
              'Represents advance payments a company receives for products or services that are to be delivered or performed in the future',
            ),
            v.metadata({ examples: [7612000000] }),
          ),
          tax_payable: v.pipe(
            v.number(),
            v.description('Represents taxes due to the government within one year'),
            v.metadata({ examples: [0] }),
          ),
          pensions: v.pipe(
            v.number(),
            v.description('Represents to pensions to be paid out'),
            v.metadata({ examples: [0] }),
          ),
          other_current_liabilities: v.pipe(
            v.number(),
            v.description('Represents other current liabilities'),
            v.metadata({ examples: [47493000000] }),
          ),
          total_current_liabilities: v.pipe(
            v.number(),
            v.description('Represents total current liabilities'),
            v.metadata({ examples: [125481000000] }),
          ),
        }),
      ),
      v.description('Current liabilities section'),
    ),
    v.metadata({
      ref: 'GetBalanceSheet_200_response_balance_sheet_inner_liabilities_current_liabilities',
    }),
  )

export type GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesCurrentLiabilities =
  v.InferOutput<
    typeof GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesCurrentLiabilitiesSchema
  >

export const GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesNonCurrentLiabilitiesSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          long_term_provisions: v.pipe(
            v.number(),
            v.description('Represents money set aside for employee benefits such as gratuity'),
            v.metadata({ examples: [0] }),
          ),
          long_term_debt: v.pipe(
            v.number(),
            v.description(
              'Represents amount of outstanding debt that has a maturity of 12 months or longer',
            ),
            v.metadata({ examples: [109106000000] }),
          ),
          provision_for_risks_and_charges: v.pipe(
            v.number(),
            v.description(
              'Represents funds set aside as assets to pay for anticipated future losses',
            ),
            v.metadata({ examples: [24689000000] }),
          ),
          deferred_liabilities: v.pipe(
            v.number(),
            v.description(
              'Represents revenue producing activity for which revenue has not yet been recognized, and is not expected to be recognized in the next 12 months',
            ),
            v.metadata({ examples: [0] }),
          ),
          derivative_product_liabilities: v.pipe(
            v.number(),
            v.description(
              'Represents the value of derivative financial instruments that a company has issued',
            ),
            v.metadata({ examples: [0] }),
          ),
          other_non_current_liabilities: v.pipe(
            v.number(),
            v.description('Represents other non-current liabilities'),
            v.metadata({ examples: [28636000000] }),
          ),
          total_non_current_liabilities: v.pipe(
            v.number(),
            v.description('Represents total non-current liabilities'),
            v.metadata({ examples: [162431000000] }),
          ),
        }),
      ),
      v.description('Non-current liabilities section'),
    ),
    v.metadata({
      ref: 'GetBalanceSheet_200_response_balance_sheet_inner_liabilities_non_current_liabilities',
    }),
  )

export type GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesNonCurrentLiabilities =
  v.InferOutput<
    typeof GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesNonCurrentLiabilitiesSchema
  >

export const GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        current_liabilities:
          GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesCurrentLiabilitiesSchema,
        non_current_liabilities:
          GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesNonCurrentLiabilitiesSchema,
        total_liabilities: v.pipe(
          v.number(),
          v.description('The sum of total_current_liabilities + total_non_current_liabilities'),
          v.metadata({ examples: [287912000000] }),
        ),
      }),
    ),
    v.description('Liabilities section of the balance sheet'),
  ),
  v.metadata({ ref: 'GetBalanceSheet_200_response_balance_sheet_inner_liabilities' }),
)

export type GetBalanceSheet200ResponseBalanceSheetInnerLiabilities = v.InferOutput<
  typeof GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesSchema
>

export const GetBalanceSheet200ResponseBalanceSheetInnerShareholdersEquitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        common_stock: v.pipe(
          v.number(),
          v.description(
            'Represents net worth of investors shares, which is equal to the total_assets - total_liabilities',
          ),
          v.metadata({ examples: [57365000000] }),
        ),
        retained_earnings: v.pipe(
          v.number(),
          v.description('Refers to the profits earned minus dividends paid'),
          v.metadata({ examples: [5562000000] }),
        ),
        other_shareholders_equity: v.pipe(
          v.number(),
          v.description('Represents other not affecting retained earnings gains and looses'),
          v.metadata({ examples: [163000000] }),
        ),
        total_shareholders_equity: v.pipe(
          v.number(),
          v.description(
            "Represents the net worth of a company, which is the amount that would be returned to shareholders if a company's total assets were liquidated, and all of its debts were repaid",
          ),
          v.metadata({ examples: [63090000000] }),
        ),
        additional_paid_in_capital: v.pipe(
          v.number(),
          v.description(
            'Represents the additional paid-in capital, which is the amount shareholders have invested in a company above the par value of its stock',
          ),
        ),
        treasury_stock: v.pipe(
          v.number(),
          v.description(
            'Represents the value of shares that have been repurchased by the company and are held in its treasury',
          ),
        ),
        minority_interest: v.pipe(
          v.number(),
          v.description(
            "Represents the portion of shareholders' equity that is attributable to minority shareholders in a subsidiary company",
          ),
        ),
      }),
    ),
    v.description("Shareholders' equity section of the balance sheet"),
  ),
  v.metadata({ ref: 'GetBalanceSheet_200_response_balance_sheet_inner_shareholders_equity' }),
)

export type GetBalanceSheet200ResponseBalanceSheetInnerShareholdersEquity = v.InferOutput<
  typeof GetBalanceSheet200ResponseBalanceSheetInnerShareholdersEquitySchema
>

export const GetBalanceSheet200ResponseBalanceSheetInnerSchema = v.pipe(
  v.object({
    fiscal_date: v.pipe(
      v.string(),
      v.description('Date of fiscal period ending'),
      v.metadata({ examples: ['2021-09-30'] }),
    ),
    year: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Fiscal year'),
        v.metadata({ examples: [2022] }),
      ),
    ),
    assets: v.optional(GetBalanceSheet200ResponseBalanceSheetInnerAssetsSchema),
    liabilities: v.optional(GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesSchema),
    shareholders_equity: v.optional(
      GetBalanceSheet200ResponseBalanceSheetInnerShareholdersEquitySchema,
    ),
  }),
  v.metadata({ ref: 'GetBalanceSheet_200_response_balance_sheet_inner' }),
)

export type GetBalanceSheet200ResponseBalanceSheetInner = v.InferOutput<
  typeof GetBalanceSheet200ResponseBalanceSheetInnerSchema
>

export const GetBalanceSheet200ResponseSchema = v.pipe(
  v.object({
    meta: GetBalanceSheet200ResponseMetaSchema,
    balance_sheet: v.pipe(
      v.array(GetBalanceSheet200ResponseBalanceSheetInnerSchema),
      v.description('Array of balance sheet records'),
    ),
  }),
  v.metadata({ ref: 'GetBalanceSheet_200_response' }),
)

export type GetBalanceSheet200Response = v.InferOutput<typeof GetBalanceSheet200ResponseSchema>

export const GetBalanceSheetConsolidated200ResponseSchema = v.pipe(
  v.object({
    balance_sheet: v.pipe(
      v.array(BalanceSheetConsolidatedItemSchema),
      v.description('Balance sheet data'),
    ),
    status: v.optional(
      v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
    ),
  }),
  v.metadata({ ref: 'GetBalanceSheetConsolidated_200_response' }),
)

export type GetBalanceSheetConsolidated200Response = v.InferOutput<
  typeof GetBalanceSheetConsolidated200ResponseSchema
>

export const AdvancedRequestValueSchema = v.pipe(
  v.partial(
    v.object({
      url: v.pipe(
        v.string(),
        v.description('Requested url'),
        v.metadata({
          examples: ['/time_series?symbol=AAPL&interval=1min&apikey=demo&outputsize=2'],
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'advanced_request_value' }),
)

export type AdvancedRequestValue = v.InferOutput<typeof AdvancedRequestValueSchema>

export const Advanced200ResponseSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('HTTP status code'),
        v.metadata({ examples: [200] }),
      ),
      status: v.pipe(
        v.string(),
        v.description('Status of the request'),
        v.metadata({ examples: ['success'] }),
      ),
      data: v.pipe(
        v.record(v.string(), v.partial(v.object({}))),
        v.description('Response data containing individual request results'),
        v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'advanced_200_response' }),
)

export type Advanced200Response = v.InferOutput<typeof Advanced200ResponseSchema>

export const GetTimeSeriesBBands200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['BBANDS - Bollinger Bands®'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of periods to average over'),
        v.metadata({ examples: [20] }),
      ),
      sd: v.pipe(
        v.number(),
        v.description('Number of standard deviations'),
        v.metadata({ examples: [2] }),
      ),
      ma_type: v.pipe(
        v.string(),
        v.description('Moving average type'),
        v.metadata({ examples: ['SMA'] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesBBands_200_response_meta_indicator' }),
)

export type GetTimeSeriesBBands200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesBBands200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesBBands200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesBBands200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesBBands_200_response_meta' }),
)

export type GetTimeSeriesBBands200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesBBands200ResponseMetaSchema
>

export const GetTimeSeriesBBands200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    upper_band: v.pipe(
      v.string(),
      v.description('Upper band value'),
      v.metadata({ examples: ['203.36511'] }),
    ),
    middle_band: v.pipe(
      v.string(),
      v.description('Middle band value'),
      v.metadata({ examples: ['202.04999'] }),
    ),
    lower_band: v.pipe(
      v.string(),
      v.description('Lower band value'),
      v.metadata({ examples: ['200.73486'] }),
    ),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesBBands_200_response_values_inner' }),
)

export type GetTimeSeriesBBands200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesBBands200ResponseValuesInnerSchema
>

export const GetTimeSeriesBBands200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesBBands200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesBBands200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesBBands_200_response' }),
)

export type GetTimeSeriesBBands200Response = v.InferOutput<
  typeof GetTimeSeriesBBands200ResponseSchema
>

export const GetTimeSeriesBeta200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['BETA - Beta'] }),
      ),
      series_type_1: v.pipe(
        v.string(),
        v.description('Price type used as the first part of technical indicator'),
        v.metadata({ examples: ['open'] }),
      ),
      series_type_2: v.pipe(
        v.string(),
        v.description('Price type used as the second part of technical indicator'),
        v.metadata({ examples: ['close'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of periods to average over'),
        v.metadata({ examples: [9] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesBeta_200_response_meta_indicator' }),
)

export type GetTimeSeriesBeta200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesBeta200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesBeta200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesBeta200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesBeta_200_response_meta' }),
)

export type GetTimeSeriesBeta200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesBeta200ResponseMetaSchema
>

export const GetTimeSeriesBeta200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    beta: v.pipe(v.string(), v.description('Beta value'), v.metadata({ examples: ['-0.05742'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesBeta_200_response_values_inner' }),
)

export type GetTimeSeriesBeta200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesBeta200ResponseValuesInnerSchema
>

export const GetTimeSeriesBeta200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesBeta200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesBeta200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesBeta_200_response' }),
)

export type GetTimeSeriesBeta200Response = v.InferOutput<typeof GetTimeSeriesBeta200ResponseSchema>

export const GetBonds200ResponseResultSchema = v.pipe(
  v.object({
    count: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Total number of matching instruments'),
      v.metadata({ examples: [6] }),
    ),
    list: v.pipe(v.array(BondResponseItemSchema), v.description('List of bonds')),
  }),
  v.metadata({ ref: 'GetBonds_200_response_result' }),
)

export type GetBonds200ResponseResult = v.InferOutput<typeof GetBonds200ResponseResultSchema>

export const GetBonds200ResponseSchema = v.pipe(
  v.object({
    result: GetBonds200ResponseResultSchema,
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetBonds_200_response' }),
)

export type GetBonds200Response = v.InferOutput<typeof GetBonds200ResponseSchema>

export const GetTimeSeriesBop200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['BOP - Balance of Power'] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesBop_200_response_meta_indicator' }),
)

export type GetTimeSeriesBop200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesBop200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesBop200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesBop200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesBop_200_response_meta' }),
)

export type GetTimeSeriesBop200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesBop200ResponseMetaSchema
>

export const GetTimeSeriesBop200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    bop: v.pipe(v.string(), v.description('Bop value'), v.metadata({ examples: ['0.27231'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesBop_200_response_values_inner' }),
)

export type GetTimeSeriesBop200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesBop200ResponseValuesInnerSchema
>

export const GetTimeSeriesBop200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesBop200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesBop200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesBop_200_response' }),
)

export type GetTimeSeriesBop200Response = v.InferOutput<typeof GetTimeSeriesBop200ResponseSchema>

export const GetCashFlow200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.object({
      symbol: v.pipe(
        v.string(),
        v.description('Symbol ticker of instrument'),
        v.metadata({ examples: ['AAPL'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of the company'),
        v.metadata({ examples: ['Apple Inc'] }),
      ),
      currency: v.pipe(
        v.string(),
        v.description('Currency of the cash flow data according to the ISO 4217 standard'),
        v.metadata({ examples: ['USD'] }),
      ),
      exchange: v.pipe(
        v.string(),
        v.description('Exchange where instrument is traded'),
        v.metadata({ examples: ['NASDAQ'] }),
      ),
      mic_code: v.pipe(
        v.string(),
        v.description('Market identifier code (MIC) under ISO 10383 standard'),
        v.metadata({ examples: ['XNAS'] }),
      ),
      exchange_timezone: v.pipe(
        v.string(),
        v.description('Exchange timezone'),
        v.metadata({ examples: ['America/New_York'] }),
      ),
      period: v.pipe(
        v.string(),
        v.description('Period of the cash flow data (Annual or Quarterly)'),
        v.metadata({ examples: ['Quarterly'] }),
      ),
    }),
    v.description('Meta information about the response'),
  ),
  v.metadata({ ref: 'GetCashFlow_200_response_meta' }),
)

export type GetCashFlow200ResponseMeta = v.InferOutput<typeof GetCashFlow200ResponseMetaSchema>

export const GetCashFlow200ResponseSchema = v.pipe(
  v.object({
    meta: GetCashFlow200ResponseMetaSchema,
    cash_flow: v.pipe(v.array(CashFlowStructSchema), v.description('Cash flow data')),
  }),
  v.metadata({ ref: 'GetCashFlow_200_response' }),
)

export type GetCashFlow200Response = v.InferOutput<typeof GetCashFlow200ResponseSchema>

export const GetCashFlowConsolidated200ResponseSchema = v.pipe(
  v.object({
    cash_flow: v.pipe(v.array(CashFlowDataSchema), v.description('Cash flow data')),
    status: v.optional(
      v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
    ),
  }),
  v.metadata({ ref: 'GetCashFlowConsolidated_200_response' }),
)

export type GetCashFlowConsolidated200Response = v.InferOutput<
  typeof GetCashFlowConsolidated200ResponseSchema
>

export const GetTimeSeriesCci200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['CCI - Commodity Channel Index'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of periods to average over'),
        v.metadata({ examples: [20] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesCci_200_response_meta_indicator' }),
)

export type GetTimeSeriesCci200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesCci200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesCci200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesCci200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesCci_200_response_meta' }),
)

export type GetTimeSeriesCci200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesCci200ResponseMetaSchema
>

export const GetTimeSeriesCci200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    cci: v.pipe(v.string(), v.description('CCI value'), v.metadata({ examples: ['-122.30794'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesCci_200_response_values_inner' }),
)

export type GetTimeSeriesCci200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesCci200ResponseValuesInnerSchema
>

export const GetTimeSeriesCci200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesCci200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesCci200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesCci_200_response' }),
)

export type GetTimeSeriesCci200Response = v.InferOutput<typeof GetTimeSeriesCci200ResponseSchema>

export const GetTimeSeriesCeil200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['CEIL - CEIL'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesCeil_200_response_meta_indicator' }),
)

export type GetTimeSeriesCeil200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesCeil200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesCeil200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesCeil200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesCeil_200_response_meta' }),
)

export type GetTimeSeriesCeil200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesCeil200ResponseMetaSchema
>

export const GetTimeSeriesCeil200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    ceil: v.pipe(v.string(), v.description('Ceil value'), v.metadata({ examples: ['202.0'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesCeil_200_response_values_inner' }),
)

export type GetTimeSeriesCeil200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesCeil200ResponseValuesInnerSchema
>

export const GetTimeSeriesCeil200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesCeil200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesCeil200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesCeil_200_response' }),
)

export type GetTimeSeriesCeil200Response = v.InferOutput<typeof GetTimeSeriesCeil200ResponseSchema>

export const GetTimeSeriesCmo200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['CMO - Chande Momentum Oscillator'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of periods to average over'),
        v.metadata({ examples: [9] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesCmo_200_response_meta_indicator' }),
)

export type GetTimeSeriesCmo200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesCmo200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesCmo200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesCmo200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesCmo_200_response_meta' }),
)

export type GetTimeSeriesCmo200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesCmo200ResponseMetaSchema
>

export const GetTimeSeriesCmo200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    cmo: v.pipe(v.string(), v.description('CMO value'), v.metadata({ examples: ['-71.24979'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesCmo_200_response_values_inner' }),
)

export type GetTimeSeriesCmo200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesCmo200ResponseValuesInnerSchema
>

export const GetTimeSeriesCmo200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesCmo200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesCmo200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesCmo_200_response' }),
)

export type GetTimeSeriesCmo200Response = v.InferOutput<typeof GetTimeSeriesCmo200ResponseSchema>

export const GetCommodities200ResponseSchema = v.pipe(
  v.object({
    count: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Count'),
      v.metadata({ examples: [100] }),
    ),
    data: v.pipe(
      v.array(CommoditiesResponseItemSchema),
      v.description('List of commodities'),
      v.metadata({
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
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetCommodities_200_response' }),
)

export type GetCommodities200Response = v.InferOutput<typeof GetCommodities200ResponseSchema>

export const GetTimeSeriesCoppock200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['COPPOCK - Coppock Curve'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
      wma_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of periods for weighted moving average'),
        v.metadata({ examples: [10] }),
      ),
      long_roc_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of periods for long term rate of change'),
        v.metadata({ examples: [14] }),
      ),
      short_roc_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of periods for short term rate of change'),
        v.metadata({ examples: [11] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesCoppock_200_response_meta_indicator' }),
)

export type GetTimeSeriesCoppock200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesCoppock200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesCoppock200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesCoppock200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesCoppock_200_response_meta' }),
)

export type GetTimeSeriesCoppock200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesCoppock200ResponseMetaSchema
>

export const GetTimeSeriesCoppock200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    coppock: v.pipe(
      v.string(),
      v.description('Coppock value'),
      v.metadata({ examples: ['-1.37253'] }),
    ),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesCoppock_200_response_values_inner' }),
)

export type GetTimeSeriesCoppock200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesCoppock200ResponseValuesInnerSchema
>

export const GetTimeSeriesCoppock200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesCoppock200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesCoppock200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesCoppock_200_response' }),
)

export type GetTimeSeriesCoppock200Response = v.InferOutput<
  typeof GetTimeSeriesCoppock200ResponseSchema
>

export const GetTimeSeriesCorrel200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ["CORREL - Pearson's Correlation Coefficient"] }),
      ),
      series_type_1: v.pipe(
        v.string(),
        v.description('Price type used as the first part of technical indicator'),
        v.metadata({ examples: ['open'] }),
      ),
      series_type_2: v.pipe(
        v.string(),
        v.description('Price type used as the second part of technical indicator'),
        v.metadata({ examples: ['close'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of periods to average over'),
        v.metadata({ examples: [9] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesCorrel_200_response_meta_indicator' }),
)

export type GetTimeSeriesCorrel200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesCorrel200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesCorrel200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesCorrel200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesCorrel_200_response_meta' }),
)

export type GetTimeSeriesCorrel200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesCorrel200ResponseMetaSchema
>

export const GetTimeSeriesCorrel200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    correl: v.pipe(
      v.string(),
      v.description('Correl value'),
      v.metadata({ examples: ['0.93282'] }),
    ),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesCorrel_200_response_values_inner' }),
)

export type GetTimeSeriesCorrel200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesCorrel200ResponseValuesInnerSchema
>

export const GetTimeSeriesCorrel200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesCorrel200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesCorrel200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesCorrel_200_response' }),
)

export type GetTimeSeriesCorrel200Response = v.InferOutput<
  typeof GetTimeSeriesCorrel200ResponseSchema
>

export const GetCountries200ResponseSchema = v.pipe(
  v.object({
    data: v.pipe(
      v.array(CountryResponseItemSchema),
      v.description('List of countries with their ISO codes, names, capital, and currency'),
    ),
  }),
  v.metadata({ ref: 'GetCountries_200_response' }),
)

export type GetCountries200Response = v.InferOutput<typeof GetCountries200ResponseSchema>

export const GetCrossListings200ResponseSchema = v.pipe(
  v.partial(v.object({ result: CrossListingsResultSchema })),
  v.metadata({ ref: 'GetCrossListings_200_response' }),
)

export type GetCrossListings200Response = v.InferOutput<typeof GetCrossListings200ResponseSchema>

export const GetTimeSeriesCrsi200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['CRSI - ConnorsRSI'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
      rsi_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of periods for RSI used to calculate price momentum'),
        v.metadata({ examples: [3] }),
      ),
      up_down_length: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of periods for RSI used to calculate up/down trend'),
        v.metadata({ examples: [2] }),
      ),
      percent_rank_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of periods used to calculate PercentRank'),
        v.metadata({ examples: [100] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesCrsi_200_response_meta_indicator' }),
)

export type GetTimeSeriesCrsi200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesCrsi200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesCrsi200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesCrsi200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesCrsi_200_response_meta' }),
)

export type GetTimeSeriesCrsi200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesCrsi200ResponseMetaSchema
>

export const GetTimeSeriesCrsi200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    crsi: v.pipe(v.string(), v.description('crsi value'), v.metadata({ examples: ['74.76102'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesCrsi_200_response_values_inner' }),
)

export type GetTimeSeriesCrsi200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesCrsi200ResponseValuesInnerSchema
>

export const GetTimeSeriesCrsi200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesCrsi200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesCrsi200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesCrsi_200_response' }),
)

export type GetTimeSeriesCrsi200Response = v.InferOutput<typeof GetTimeSeriesCrsi200ResponseSchema>

export const GetCryptocurrencies200ResponseSchema = v.pipe(
  v.object({
    count: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Count'),
      v.metadata({ examples: [100] }),
    ),
    data: v.pipe(
      v.array(CryptocurrencyResponseItemSchema),
      v.description('List of cryptocurrencies'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetCryptocurrencies_200_response' }),
)

export type GetCryptocurrencies200Response = v.InferOutput<
  typeof GetCryptocurrencies200ResponseSchema
>

export const GetCryptocurrencyExchanges200ResponseSchema = v.pipe(
  v.object({
    data: v.pipe(
      v.array(CryptocurrencyExchangesResponseItemSchema),
      v.description('List of cryptocurrency exchanges'),
      v.metadata({
        examples: [
          [{ name: 'Binance' }, { name: 'Coinbase Pro' }, { name: 'Kraken' }, { name: 'OKX' }],
        ],
      }),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetCryptocurrencyExchanges_200_response' }),
)

export type GetCryptocurrencyExchanges200Response = v.InferOutput<
  typeof GetCryptocurrencyExchanges200ResponseSchema
>

export const GetCurrencyConversion200ResponseSchema = v.pipe(
  v.object({
    symbol: v.pipe(
      v.string(),
      v.description('Requested currency symbol'),
      v.metadata({ examples: ['USD/JPY'] }),
    ),
    rate: v.pipe(
      v.number(),
      v.description('Real-time exchange rate for the corresponding symbol'),
      v.metadata({ examples: [105.12] }),
    ),
    amount: v.optional(
      v.pipe(
        v.number(),
        v.description('Amount of converted currency'),
        v.metadata({ examples: [12824.64] }),
      ),
    ),
    timestamp: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp of the rate'),
      v.metadata({ examples: [1602714051] }),
    ),
  }),
  v.metadata({ ref: 'GetCurrencyConversion_200_response' }),
)

export type GetCurrencyConversion200Response = v.InferOutput<
  typeof GetCurrencyConversion200ResponseSchema
>

export const GetTimeSeriesDema200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['DEMA - Double Exponential Moving Average'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of periods to average over'),
        v.metadata({ examples: [9] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesDema_200_response_meta_indicator' }),
)

export type GetTimeSeriesDema200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesDema200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesDema200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesDema200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesDema_200_response_meta' }),
)

export type GetTimeSeriesDema200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesDema200ResponseMetaSchema
>

export const GetTimeSeriesDema200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    dema: v.pipe(v.string(), v.description('Dema value'), v.metadata({ examples: ['200.93371'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesDema_200_response_values_inner' }),
)

export type GetTimeSeriesDema200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesDema200ResponseValuesInnerSchema
>

export const GetTimeSeriesDema200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesDema200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesDema200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesDema_200_response' }),
)

export type GetTimeSeriesDema200Response = v.InferOutput<typeof GetTimeSeriesDema200ResponseSchema>

export const GetDirectHolders200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.object({
      symbol: v.pipe(
        v.string(),
        v.description('Ticker symbol of instrument'),
        v.metadata({ examples: ['7203'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of symbol'),
        v.metadata({ examples: ['Elm Co.'] }),
      ),
      currency: v.pipe(
        v.string(),
        v.description('Currency of the instrument according to the ISO 4217 standard'),
        v.metadata({ examples: ['SAR'] }),
      ),
      exchange: v.pipe(
        v.string(),
        v.description('Exchange where instrument is traded'),
        v.metadata({ examples: ['Tadawul'] }),
      ),
      mic_code: v.pipe(
        v.string(),
        v.description('Market identifier code (MIC) under ISO 10383 standard'),
        v.metadata({ examples: ['XSAU'] }),
      ),
      exchange_timezone: v.pipe(
        v.string(),
        v.description('Timezone of the exchange'),
        v.metadata({ examples: ['Asia/Riyadh'] }),
      ),
    }),
    v.description('Meta information about the financial instrument'),
  ),
  v.metadata({ ref: 'GetDirectHolders_200_response_meta' }),
)

export type GetDirectHolders200ResponseMeta = v.InferOutput<
  typeof GetDirectHolders200ResponseMetaSchema
>

export const GetDirectHolders200ResponseSchema = v.pipe(
  v.object({
    meta: GetDirectHolders200ResponseMetaSchema,
    direct_holders: v.pipe(
      v.array(DirectHolderItemSchema),
      v.description('List of direct holders for the financial instrument'),
    ),
  }),
  v.metadata({ ref: 'GetDirectHolders_200_response' }),
)

export type GetDirectHolders200Response = v.InferOutput<typeof GetDirectHolders200ResponseSchema>

export const GetTimeSeriesDiv200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['DIV - Arithmetic Division'] }),
      ),
      series_type_1: v.pipe(
        v.string(),
        v.description('Price type used as the first part of technical indicator'),
        v.metadata({ examples: ['open'] }),
      ),
      series_type_2: v.pipe(
        v.string(),
        v.description('Price type used as the second part of technical indicator'),
        v.metadata({ examples: ['close'] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesDiv_200_response_meta_indicator' }),
)

export type GetTimeSeriesDiv200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesDiv200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesDiv200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesDiv200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesDiv_200_response_meta' }),
)

export type GetTimeSeriesDiv200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesDiv200ResponseMetaSchema
>

export const GetTimeSeriesDiv200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    div: v.pipe(v.string(), v.description('Div value'), v.metadata({ examples: ['1.00201'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesDiv_200_response_values_inner' }),
)

export type GetTimeSeriesDiv200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesDiv200ResponseValuesInnerSchema
>

export const GetTimeSeriesDiv200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesDiv200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesDiv200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesDiv_200_response' }),
)

export type GetTimeSeriesDiv200Response = v.InferOutput<typeof GetTimeSeriesDiv200ResponseSchema>

export const GetDividends200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        symbol: v.pipe(
          v.string(),
          v.description('Ticker symbol of instrument'),
          v.metadata({ examples: ['AAPL'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Name of symbol'),
          v.metadata({ examples: ['Apple Inc'] }),
        ),
        currency: v.pipe(
          v.string(),
          v.description('Currency in which instrument is traded'),
          v.metadata({ examples: ['USD'] }),
        ),
        exchange: v.pipe(
          v.string(),
          v.description('Exchange where instrument is traded'),
          v.metadata({ examples: ['NASDAQ'] }),
        ),
        mic_code: v.pipe(
          v.string(),
          v.description('Market identifier code (MIC) under ISO 10383 standard'),
          v.metadata({ examples: ['XNAS'] }),
        ),
        exchange_timezone: v.pipe(
          v.string(),
          v.description('Timezone of the exchange'),
          v.metadata({ examples: ['America/New_York'] }),
        ),
      }),
    ),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetDividends_200_response_meta' }),
)

export type GetDividends200ResponseMeta = v.InferOutput<typeof GetDividends200ResponseMetaSchema>

export const GetDividends200ResponseDividendsInnerSchema = v.pipe(
  v.object({
    ex_date: v.pipe(
      v.string(),
      v.description('Stands for the ex date'),
      v.metadata({ examples: ['2021-08-06'] }),
    ),
    amount: v.pipe(
      v.number(),
      v.description('Stands for the payment amount'),
      v.metadata({ examples: [0.22] }),
    ),
  }),
  v.metadata({ ref: 'GetDividends_200_response_dividends_inner' }),
)

export type GetDividends200ResponseDividendsInner = v.InferOutput<
  typeof GetDividends200ResponseDividendsInnerSchema
>

export const GetDividends200ResponseSchema = v.pipe(
  v.object({
    meta: GetDividends200ResponseMetaSchema,
    dividends: v.pipe(
      v.array(GetDividends200ResponseDividendsInnerSchema),
      v.description('List of dividends'),
    ),
  }),
  v.metadata({ ref: 'GetDividends_200_response' }),
)

export type GetDividends200Response = v.InferOutput<typeof GetDividends200ResponseSchema>

export const GetTimeSeriesDpo200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['DPO - Detrended Price Oscillator'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of periods to average over'),
        v.metadata({ examples: [21] }),
      ),
      centered: v.pipe(
        v.boolean(),
        v.description('Specifies if there should be a shift to match the current price'),
        v.metadata({ examples: [false] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesDpo_200_response_meta_indicator' }),
)

export type GetTimeSeriesDpo200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesDpo200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesDpo200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesDpo200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesDpo_200_response_meta' }),
)

export type GetTimeSeriesDpo200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesDpo200ResponseMetaSchema
>

export const GetTimeSeriesDpo200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2025-04-01'] }),
    ),
    dpo: v.pipe(v.string(), v.description('DPO value'), v.metadata({ examples: ['-7.99619'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesDpo_200_response_values_inner' }),
)

export type GetTimeSeriesDpo200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesDpo200ResponseValuesInnerSchema
>

export const GetTimeSeriesDpo200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesDpo200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesDpo200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesDpo_200_response' }),
)

export type GetTimeSeriesDpo200Response = v.InferOutput<typeof GetTimeSeriesDpo200ResponseSchema>

export const GetTimeSeriesDx200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['DX - Directional Movement Index'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of periods to average over'),
        v.metadata({ examples: [14] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesDx_200_response_meta_indicator' }),
)

export type GetTimeSeriesDx200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesDx200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesDx200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesDx200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesDx_200_response_meta' }),
)

export type GetTimeSeriesDx200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesDx200ResponseMetaSchema
>

export const GetTimeSeriesDx200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    dx: v.pipe(v.string(), v.description('dx value'), v.metadata({ examples: ['68.70803'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesDx_200_response_values_inner' }),
)

export type GetTimeSeriesDx200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesDx200ResponseValuesInnerSchema
>

export const GetTimeSeriesDx200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesDx200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesDx200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesDx_200_response' }),
)

export type GetTimeSeriesDx200Response = v.InferOutput<typeof GetTimeSeriesDx200ResponseSchema>

export const GetEarliestTimestamp200ResponseSchema = v.pipe(
  v.object({
    unix_time: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Datetime converted to UNIX timestamp'),
      v.metadata({ examples: [345479400] }),
    ),
    datetime: v.pipe(
      v.string(),
      v.description('Earliest datetime, the format depends on interval'),
      v.metadata({ examples: ['1980-12-12'] }),
    ),
  }),
  v.metadata({ ref: 'GetEarliestTimestamp_200_response' }),
)

export type GetEarliestTimestamp200Response = v.InferOutput<
  typeof GetEarliestTimestamp200ResponseSchema
>

export const GetEarnings200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.object({
      symbol: v.pipe(
        v.string(),
        v.description('Symbol of the instrument'),
        v.metadata({ examples: ['AAPL'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of the company'),
        v.metadata({ examples: ['Apple Inc'] }),
      ),
      currency: v.pipe(
        v.string(),
        v.description('Currency in which the instrument is traded'),
        v.metadata({ examples: ['USD'] }),
      ),
      exchange: v.pipe(
        v.string(),
        v.description('Exchange where the instrument is traded'),
        v.metadata({ examples: ['NASDAQ'] }),
      ),
      mic_code: v.pipe(
        v.string(),
        v.description('Market identifier code (MIC) under ISO 10383 standard'),
        v.metadata({ examples: ['XNAS'] }),
      ),
      exchange_timezone: v.pipe(
        v.string(),
        v.description('Timezone of the exchange'),
        v.metadata({ examples: ['America/New_York'] }),
      ),
    }),
    v.description('Metadata about the instrument'),
  ),
  v.metadata({ ref: 'GetEarnings_200_response_meta' }),
)

export type GetEarnings200ResponseMeta = v.InferOutput<typeof GetEarnings200ResponseMetaSchema>

export const GetEarnings200ResponseSchema = v.pipe(
  v.object({
    meta: GetEarnings200ResponseMetaSchema,
    earnings: v.pipe(v.array(EarningsItemSchema), v.description('List of earnings data')),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetEarnings_200_response' }),
)

export type GetEarnings200Response = v.InferOutput<typeof GetEarnings200ResponseSchema>

export const GetEarningsCalendar200ResponseEarningsValueInnerSchema = v.pipe(
  v.partial(
    v.object({
      symbol: v.pipe(
        v.string(),
        v.description('Instrument symbol (ticker)'),
        v.metadata({ examples: ['BR'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Full name of instrument'),
        v.metadata({ examples: ['Broadridge Financial Solutions Inc'] }),
      ),
      currency: v.pipe(
        v.string(),
        v.description('Currency in which instrument is traded by ISO 4217 standard'),
        v.metadata({ examples: ['USD'] }),
      ),
      exchange: v.pipe(
        v.string(),
        v.description('Exchange where instrument is traded'),
        v.metadata({ examples: ['NYSE'] }),
      ),
      mic_code: v.pipe(
        v.string(),
        v.description('Market identifier code (MIC) under ISO 10383 standard'),
        v.metadata({ examples: ['XNYS'] }),
      ),
      country: v.pipe(
        v.string(),
        v.description('Country where exchange is located'),
        v.metadata({ examples: ['United States'] }),
      ),
      time: v.pipe(
        v.string(),
        v.description(
          'Can be either of the following values: `Pre Market`, `After Hours`, `Time Not Supplied`',
        ),
        v.metadata({ examples: ['Time Not Supplied'] }),
      ),
      eps_estimate: v.pipe(
        v.number(),
        v.description('Analyst estimate of the future company earning'),
        v.metadata({ examples: [1.72] }),
      ),
      eps_actual: v.pipe(
        v.number(),
        v.description('Actual value of reported earning'),
        v.metadata({ examples: [1.67] }),
      ),
      difference: v.pipe(
        v.number(),
        v.description('Delta between `eps_actual` and `eps_estimate`'),
        v.metadata({ examples: [-0.05] }),
      ),
      surprise_prc: v.pipe(
        v.number(),
        v.description('Surprise in percentage of the `eps_actual` related to `eps_estimate`'),
        v.metadata({ examples: [-2.9] }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetEarningsCalendar_200_response_earnings_value_inner' }),
)

export type GetEarningsCalendar200ResponseEarningsValueInner = v.InferOutput<
  typeof GetEarningsCalendar200ResponseEarningsValueInnerSchema
>

export const GetEarningsCalendar200ResponseSchema = v.pipe(
  v.object({
    earnings: v.pipe(
      v.record(v.string(), v.array(GetEarningsCalendar200ResponseEarningsValueInnerSchema)),
      v.description('Map of dates to earnings data'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetEarningsCalendar_200_response' }),
)

export type GetEarningsCalendar200Response = v.InferOutput<
  typeof GetEarningsCalendar200ResponseSchema
>

export const GetEarningsEstimate200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.object({
      symbol: v.pipe(
        v.string(),
        v.description('Symbol ticker of the instrument'),
        v.metadata({ examples: ['AAPL'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of the instrument'),
        v.metadata({ examples: ['Apple Inc'] }),
      ),
      currency: v.pipe(
        v.string(),
        v.description('Currency in which the instrument is traded'),
        v.metadata({ examples: ['USD'] }),
      ),
      exchange_timezone: v.pipe(
        v.string(),
        v.description('Timezone of the exchange'),
        v.metadata({ examples: ['America/New_York'] }),
      ),
      exchange: v.pipe(
        v.string(),
        v.description('Exchange where the instrument is traded'),
        v.metadata({ examples: ['NASDAQ'] }),
      ),
      mic_code: v.pipe(
        v.string(),
        v.description('Market identifier code (MIC) under ISO 10383 standard'),
        v.metadata({ examples: ['XNGS'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('Type of the instrument'),
        v.metadata({ examples: ['Common Stock'] }),
      ),
    }),
    v.description('Meta information about the symbol'),
  ),
  v.metadata({ ref: 'GetEarningsEstimate_200_response_meta' }),
)

export type GetEarningsEstimate200ResponseMeta = v.InferOutput<
  typeof GetEarningsEstimate200ResponseMetaSchema
>

export const GetEarningsEstimate200ResponseEarningsEstimateInnerSchema = v.pipe(
  v.object({
    date: v.pipe(
      v.string(),
      v.description('Date of the earnings estimate'),
      v.metadata({ examples: ['2022-09-30'] }),
    ),
    period: v.pipe(
      v.string(),
      v.description(
        'Period of estimation, can be `current_quarter`, `next_quarter`, `current_year`, or `next_year`',
      ),
      v.metadata({ examples: ['current_quarter'] }),
    ),
    number_of_analysts: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of analysts that made the estimation'),
        v.metadata({ examples: [27] }),
      ),
    ),
    avg_estimate: v.optional(
      v.pipe(
        v.number(),
        v.description('Average estimation across analysts'),
        v.metadata({ examples: [1.26] }),
      ),
    ),
    low_estimate: v.optional(
      v.pipe(
        v.number(),
        v.description('Lowest estimation given by an analyst'),
        v.metadata({ examples: [1.13] }),
      ),
    ),
    high_estimate: v.optional(
      v.pipe(
        v.number(),
        v.description('Highest estimation given by an analyst'),
        v.metadata({ examples: [1.35] }),
      ),
    ),
    year_ago_eps: v.optional(
      v.pipe(
        v.number(),
        v.description("Average estimation of this period's earnings given a year ago"),
        v.metadata({ examples: [1.24] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetEarningsEstimate_200_response_earnings_estimate_inner' }),
)

export type GetEarningsEstimate200ResponseEarningsEstimateInner = v.InferOutput<
  typeof GetEarningsEstimate200ResponseEarningsEstimateInnerSchema
>

export const GetEarningsEstimate200ResponseSchema = v.pipe(
  v.object({
    meta: GetEarningsEstimate200ResponseMetaSchema,
    earnings_estimate: v.pipe(
      v.array(GetEarningsEstimate200ResponseEarningsEstimateInnerSchema),
      v.description('List of earnings estimates'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetEarningsEstimate_200_response' }),
)

export type GetEarningsEstimate200Response = v.InferOutput<
  typeof GetEarningsEstimate200ResponseSchema
>

export const GetEdgarFilingsArchive200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.object({
      symbol: v.pipe(
        v.string(),
        v.description('Ticker of the company'),
        v.metadata({ examples: ['AAPL'] }),
      ),
      exchange: v.pipe(
        v.string(),
        v.description('Exchange name where the company is listed'),
        v.metadata({ examples: ['NASDAQ'] }),
      ),
      mic_code: v.pipe(
        v.string(),
        v.description('Market Identifier Code (MIC) under ISO 10383 standard'),
        v.metadata({ examples: ['XNGS'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('Issue type of the stock'),
        v.metadata({ examples: ['Common Stock'] }),
      ),
    }),
    v.description('Meta information about the company and listing'),
  ),
  v.metadata({ ref: 'GetEdgarFilingsArchive_200_response_meta' }),
)

export type GetEdgarFilingsArchive200ResponseMeta = v.InferOutput<
  typeof GetEdgarFilingsArchive200ResponseMetaSchema
>

export const GetEdgarFilingsArchive200ResponseSchema = v.pipe(
  v.object({
    meta: GetEdgarFilingsArchive200ResponseMetaSchema,
    values: v.pipe(v.array(EdgarFilingValueSchema), v.description('List of filings')),
  }),
  v.metadata({ ref: 'GetEdgarFilingsArchive_200_response' }),
)

export type GetEdgarFilingsArchive200Response = v.InferOutput<
  typeof GetEdgarFilingsArchive200ResponseSchema
>

export const GetTimeSeriesEma200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['EMA - Exponential Moving Average'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of periods to average over'),
        v.metadata({ examples: [9] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesEma_200_response_meta_indicator' }),
)

export type GetTimeSeriesEma200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesEma200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesEma200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesEma200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesEma_200_response_meta' }),
)

export type GetTimeSeriesEma200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesEma200ResponseMetaSchema
>

export const GetTimeSeriesEma200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    ema: v.pipe(v.string(), v.description('EMA value'), v.metadata({ examples: ['201.38109'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesEma_200_response_values_inner' }),
)

export type GetTimeSeriesEma200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesEma200ResponseValuesInnerSchema
>

export const GetTimeSeriesEma200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesEma200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesEma200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesEma_200_response' }),
)

export type GetTimeSeriesEma200Response = v.InferOutput<typeof GetTimeSeriesEma200ResponseSchema>

export const GetEod200ResponseSchema = v.pipe(
  v.object({
    symbol: v.pipe(v.string(), v.description('Symbol passed'), v.metadata({ examples: ['AAPL'] })),
    exchange: v.pipe(
      v.string(),
      v.description('Exchange where instrument is traded'),
      v.metadata({ examples: ['NASDAQ'] }),
    ),
    mic_code: v.optional(
      v.pipe(
        v.string(),
        v.description('Market identifier code (MIC) under ISO 10383 standard'),
        v.metadata({ examples: ['XNAS'] }),
      ),
    ),
    currency: v.optional(
      v.pipe(
        v.string(),
        v.description('Currency in which instrument is denominated'),
        v.metadata({ examples: ['USD'] }),
      ),
    ),
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in defined timezone referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2021-09-16'] }),
    ),
    close: v.pipe(
      v.string(),
      v.description('The most recent end of day close price'),
      v.metadata({ examples: ['148.79'] }),
    ),
  }),
  v.metadata({ ref: 'GetEod_200_response' }),
)

export type GetEod200Response = v.InferOutput<typeof GetEod200ResponseSchema>

export const GetEpsRevisions200ResponseEpsRevisionInnerSchema = v.pipe(
  v.object({
    date: v.pipe(
      v.string(),
      v.description('Date of the EPS estimate'),
      v.metadata({ examples: ['2022-09-30'] }),
    ),
    period: v.pipe(
      v.string(),
      v.description(
        'Period of estimation, can be `current_quarter`, `next_quarter`, `current_year`, or `next_year`',
      ),
      v.metadata({ examples: ['current_quarter'] }),
    ),
    up_last_week: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of up revisions over the last 7 days'),
        v.metadata({ examples: [1] }),
      ),
    ),
    up_last_month: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of up revisions over the last 30 days'),
        v.metadata({ examples: [5] }),
      ),
    ),
    down_last_week: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of down revisions over the last 7 days'),
        v.metadata({ examples: [0] }),
      ),
    ),
    down_last_month: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of down revisions over the last 30 days'),
        v.metadata({ examples: [0] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetEpsRevisions_200_response_eps_revision_inner' }),
)

export type GetEpsRevisions200ResponseEpsRevisionInner = v.InferOutput<
  typeof GetEpsRevisions200ResponseEpsRevisionInnerSchema
>

export const GetEpsRevisions200ResponseSchema = v.pipe(
  v.object({
    meta: GetEarningsEstimate200ResponseMetaSchema,
    eps_revision: v.pipe(
      v.array(GetEpsRevisions200ResponseEpsRevisionInnerSchema),
      v.description('EPS revision data'),
    ),
    status: v.pipe(
      v.string(),
      v.description('Status of the response'),
      v.metadata({ examples: ['ok'] }),
    ),
  }),
  v.metadata({ ref: 'GetEpsRevisions_200_response' }),
)

export type GetEpsRevisions200Response = v.InferOutput<typeof GetEpsRevisions200ResponseSchema>

export const GetEpsTrend200ResponseEpsTrendInnerSchema = v.pipe(
  v.object({
    date: v.pipe(
      v.string(),
      v.description('Date of the estimation'),
      v.metadata({ examples: ['2022-09-30'] }),
    ),
    period: v.pipe(
      v.string(),
      v.description(
        'Period of estimation, can be `current_quarter`, `next_quarter`, `current_year`, or `next_year`',
      ),
      v.metadata({ examples: ['current_quarter'] }),
    ),
    current_estimate: v.optional(
      v.pipe(
        v.number(),
        v.description('Actual EPS estimation for the period'),
        v.metadata({ examples: [1.26] }),
      ),
    ),
    '7_days_ago': v.optional(
      v.pipe(
        v.number(),
        v.description('EPS estimation value 7 days ago'),
        v.metadata({ examples: [1.26] }),
      ),
    ),
    '30_days_ago': v.optional(
      v.pipe(
        v.number(),
        v.description('EPS estimation value 30 days ago'),
        v.metadata({ examples: [1.31] }),
      ),
    ),
    '60_days_ago': v.optional(
      v.pipe(
        v.number(),
        v.description('EPS estimation value 60 days ago'),
        v.metadata({ examples: [1.32] }),
      ),
    ),
    '90_days_ago': v.optional(
      v.pipe(
        v.number(),
        v.description('EPS estimation value 90 days ago'),
        v.metadata({ examples: [1.33] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetEpsTrend_200_response_eps_trend_inner' }),
)

export type GetEpsTrend200ResponseEpsTrendInner = v.InferOutput<
  typeof GetEpsTrend200ResponseEpsTrendInnerSchema
>

export const GetEpsTrend200ResponseSchema = v.pipe(
  v.object({
    meta: GetEarningsEstimate200ResponseMetaSchema,
    eps_trend: v.pipe(
      v.array(GetEpsTrend200ResponseEpsTrendInnerSchema),
      v.description('EPS trend data'),
    ),
    status: v.pipe(
      v.string(),
      v.description('Status of the response'),
      v.metadata({ examples: ['ok'] }),
    ),
  }),
  v.metadata({ ref: 'GetEpsTrend_200_response' }),
)

export type GetEpsTrend200Response = v.InferOutput<typeof GetEpsTrend200ResponseSchema>

export const GetEtf200ResponseSchema = v.pipe(
  v.object({
    count: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Count'),
      v.metadata({ examples: [100] }),
    ),
    data: v.pipe(v.array(EtfResponseItemSchema), v.description('List of ETFs')),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetEtf_200_response' }),
)

export type GetEtf200Response = v.InferOutput<typeof GetEtf200ResponseSchema>

export const GetETFsFamily200ResponseSchema = v.pipe(
  v.object({
    result: v.pipe(
      v.record(v.string(), v.array(v.string())),
      v.description('List of fund families by country'),
      v.metadata({
        examples: [
          {
            India: ['Aberdeen Standard Fund Managers Limited', 'Aditya Birla Sun Life AMC Ltd'],
            'United States': [
              'Aegon Asset Management UK PLC',
              'Ampega Investment GmbH',
              'Aviva SpA',
            ],
          },
        ],
      }),
    ),
    status: v.pipe(
      v.string(),
      v.description('Status of the response'),
      v.metadata({ examples: ['ok'] }),
    ),
  }),
  v.metadata({ ref: 'GetETFsFamily_200_response' }),
)

export type GetETFsFamily200Response = v.InferOutput<typeof GetETFsFamily200ResponseSchema>

export const GetETFsList200ResponseResultSchema = v.pipe(
  v.object({
    count: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Total number of matching funds'),
      v.metadata({ examples: [1000] }),
    ),
    list: v.pipe(v.array(ETFsListResponseItemSchema), v.description('List of ETFs')),
  }),
  v.metadata({ ref: 'GetETFsList_200_response_result' }),
)

export type GetETFsList200ResponseResult = v.InferOutput<typeof GetETFsList200ResponseResultSchema>

export const GetETFsList200ResponseSchema = v.pipe(
  v.object({
    result: GetETFsList200ResponseResultSchema,
    status: v.pipe(
      v.string(),
      v.description('Status of the response'),
      v.metadata({ examples: ['ok'] }),
    ),
  }),
  v.metadata({ ref: 'GetETFsList_200_response' }),
)

export type GetETFsList200Response = v.InferOutput<typeof GetETFsList200ResponseSchema>

export const GetETFsType200ResponseSchema = v.pipe(
  v.object({
    result: v.pipe(
      v.record(v.string(), v.array(v.string())),
      v.description('List of fund types by country'),
      v.metadata({
        examples: [
          {
            Singapore: ['Property - Indirect Asia', 'Sector Equity Water'],
            'United States': ['Asia-Pacific ex-Japan Equity', 'EUR Flexible Allocation - Global'],
          },
        ],
      }),
    ),
    status: v.pipe(
      v.string(),
      v.description('Status of the response'),
      v.metadata({ examples: ['ok'] }),
    ),
  }),
  v.metadata({ ref: 'GetETFsType_200_response' }),
)

export type GetETFsType200Response = v.InferOutput<typeof GetETFsType200ResponseSchema>

export const GetETFsWorld200ResponseEtfSummarySchema = v.pipe(
  v.pipe(
    v.object({
      symbol: v.pipe(
        v.string(),
        v.description('All available fund types segmented by country'),
        v.metadata({ examples: ['IVV'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Fund name'),
        v.metadata({ examples: ['iShares Core S&P 500 ETF'] }),
      ),
      fund_family: v.optional(
        v.pipe(
          v.string(),
          v.description('Investment company that manages the fund'),
          v.metadata({ examples: ['iShares'] }),
        ),
      ),
      fund_type: v.optional(
        v.pipe(
          v.string(),
          v.description('Type of the fund'),
          v.metadata({ examples: ['Large Blend'] }),
        ),
      ),
      currency: v.optional(
        v.pipe(
          v.string(),
          v.description('Currency of fund price'),
          v.metadata({ examples: ['USD'] }),
        ),
      ),
      share_class_inception_date: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The date from which the fund started operations and the returns are calculated',
          ),
          v.metadata({ examples: ['2000-11-13'] }),
        ),
      ),
      ytd_return: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Percentage of profit of the fund since the first trading day of the current calendar year',
          ),
          v.metadata({ examples: [-0.0537] }),
        ),
      ),
      expense_ratio_net: v.optional(
        v.pipe(
          v.number(),
          v.description(
            "Percentage of ETF assets steered toward a fund's operating expenses and fund management fees",
          ),
          v.metadata({ examples: [-0.004] }),
        ),
      ),
      yield: v.optional(
        v.pipe(
          v.number(),
          v.description(
            "Income returned to its investors through interest and dividends generated by the fund's investments",
          ),
          v.metadata({ examples: [0.0133] }),
        ),
      ),
      nav: v.optional(
        v.pipe(
          v.number(),
          v.description('Net Asset Value: fund value minus liabilities'),
          v.metadata({ examples: [413.24] }),
        ),
      ),
      last_price: v.optional(
        v.pipe(
          v.number(),
          v.description('Last price of the fund'),
          v.metadata({ examples: [413.24] }),
        ),
      ),
      turnover_rate: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Percentage rate at which ETF replaces its holdings on investment every year',
          ),
          v.metadata({ examples: [0.04] }),
        ),
      ),
      net_assets: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Total assets of a fund minus its total liabilities'),
          v.metadata({ examples: [753409982464] }),
        ),
      ),
      overview: v.optional(
        v.pipe(
          v.string(),
          v.description('Description of the fund'),
          v.metadata({
            examples: [
              "The investment seeks to track the performance of the Standard & Poor's 500...",
            ],
          }),
        ),
      ),
    }),
    v.description('A brief summary of a etf'),
  ),
  v.metadata({ ref: 'GetETFsWorld_200_response_etf_summary' }),
)

export type GetETFsWorld200ResponseEtfSummary = v.InferOutput<
  typeof GetETFsWorld200ResponseEtfSummarySchema
>

export const GetETFsWorld200ResponseEtfPerformanceTrailingReturnsInnerSchema = v.pipe(
  v.partial(
    v.object({
      period: v.pipe(
        v.string(),
        v.description('Period of trailing returns'),
        v.metadata({ examples: ['ytd'] }),
      ),
      share_class_return: v.pipe(
        v.number(),
        v.description('Fund returns (%) generated over a given period'),
        v.metadata({ examples: [-0.0751] }),
      ),
      category_return: v.pipe(
        v.number(),
        v.description('Same category average returns (%) generated over a given period'),
        v.metadata({ examples: [0.1484] }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetETFsWorld_200_response_etf_performance_trailing_returns_inner' }),
)

export type GetETFsWorld200ResponseEtfPerformanceTrailingReturnsInner = v.InferOutput<
  typeof GetETFsWorld200ResponseEtfPerformanceTrailingReturnsInnerSchema
>

export const GetETFsWorld200ResponseEtfPerformanceAnnualTotalReturnsInnerSchema = v.pipe(
  v.partial(
    v.object({
      year: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Year of total returns'),
        v.metadata({ examples: [2021] }),
      ),
      share_class_return: v.pipe(
        v.number(),
        v.description('Fund total returns (%) generated over a given year'),
        v.metadata({ examples: [0.2866] }),
      ),
      category_return: v.pipe(
        v.number(),
        v.description('Same category average total returns (%) generated over a given year'),
        v.metadata({ examples: [0] }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetETFsWorld_200_response_etf_performance_annual_total_returns_inner' }),
)

export type GetETFsWorld200ResponseEtfPerformanceAnnualTotalReturnsInner = v.InferOutput<
  typeof GetETFsWorld200ResponseEtfPerformanceAnnualTotalReturnsInnerSchema
>

export const GetETFsWorld200ResponseEtfPerformanceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        trailing_returns: v.pipe(
          v.array(GetETFsWorld200ResponseEtfPerformanceTrailingReturnsInnerSchema),
          v.description(
            'Performance returns of the fund and its category over various trailing time periods',
          ),
        ),
        annual_total_returns: v.pipe(
          v.array(GetETFsWorld200ResponseEtfPerformanceAnnualTotalReturnsInnerSchema),
          v.description('Fund and category total returns (%) for each calendar year'),
        ),
      }),
    ),
    v.description('Detailed performance of a etf'),
  ),
  v.metadata({ ref: 'GetETFsWorld_200_response_etf_performance' }),
)

export type GetETFsWorld200ResponseEtfPerformance = v.InferOutput<
  typeof GetETFsWorld200ResponseEtfPerformanceSchema
>

export const GetETFsWorld200ResponseEtfRiskVolatilityMeasuresInnerSchema = v.pipe(
  v.partial(
    v.object({
      period: v.pipe(
        v.string(),
        v.description('Period of a measure'),
        v.metadata({ examples: ['3_year'] }),
      ),
      alpha: v.pipe(
        v.number(),
        v.description('Alpha score of a fund'),
        v.metadata({ examples: [-0.03] }),
      ),
      alpha_category: v.pipe(
        v.number(),
        v.description("Average alpha score of a fund's category"),
        v.metadata({ examples: [-0.02] }),
      ),
      beta: v.pipe(
        v.number(),
        v.description('Beta score of a fund'),
        v.metadata({ examples: [1] }),
      ),
      beta_category: v.pipe(
        v.number(),
        v.description("Average beta score of a fund's category"),
        v.metadata({ examples: [0.01] }),
      ),
      mean_annual_return: v.pipe(
        v.number(),
        v.description('Mean annual return of a fund'),
        v.metadata({ examples: [1.58] }),
      ),
      mean_annual_return_category: v.pipe(
        v.number(),
        v.description("Average mean annual return of a fund's category"),
        v.metadata({ examples: [0.01] }),
      ),
      r_squared: v.pipe(
        v.number(),
        v.description('R-squared metric of a fund'),
        v.metadata({ examples: [100] }),
      ),
      r_squared_category: v.pipe(
        v.number(),
        v.description("Average r-squared metric of a fund's category"),
        v.metadata({ examples: [0.95] }),
      ),
      std: v.pipe(
        v.number(),
        v.description('Standard deviation of a fund'),
        v.metadata({ examples: [18.52] }),
      ),
      std_category: v.pipe(
        v.number(),
        v.description("Average standard deviation of a fund's category"),
        v.metadata({ examples: [0.19] }),
      ),
      sharpe_ratio: v.pipe(
        v.number(),
        v.description('Sharpe ratio of a fund'),
        v.metadata({ examples: [0.95] }),
      ),
      sharpe_ratio_category: v.pipe(
        v.number(),
        v.description("Average sharpe ratio of a fund's category"),
        v.metadata({ examples: [0.01] }),
      ),
      treynor_ratio: v.pipe(
        v.number(),
        v.description('Treynor ratio of a fund'),
        v.metadata({ examples: [17.41] }),
      ),
      treynor_ratio_category: v.pipe(
        v.number(),
        v.description("Average treynor ratio of a fund's category"),
        v.metadata({ examples: [0.16] }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetETFsWorld_200_response_etf_risk_volatility_measures_inner' }),
)

export type GetETFsWorld200ResponseEtfRiskVolatilityMeasuresInner = v.InferOutput<
  typeof GetETFsWorld200ResponseEtfRiskVolatilityMeasuresInnerSchema
>

export const GetETFsWorld200ResponseEtfRiskValuationMetricsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        price_to_earnings: v.pipe(
          v.number(),
          v.description('Fund price to earnings metric'),
          v.metadata({ examples: [26.46] }),
        ),
        price_to_book: v.pipe(
          v.number(),
          v.description('Fund price to book metric'),
          v.metadata({ examples: [4.42] }),
        ),
        price_to_sales: v.pipe(
          v.number(),
          v.description('Fund price to sales metric'),
          v.metadata({ examples: [2.96] }),
        ),
        price_to_cashflow: v.pipe(
          v.number(),
          v.description('Fund price to cashflow metric'),
          v.metadata({ examples: [17.57] }),
        ),
      }),
    ),
    v.description('Valuation ratios and metrics of the fund and its category'),
  ),
  v.metadata({ ref: 'GetETFsWorld_200_response_etf_risk_valuation_metrics' }),
)

export type GetETFsWorld200ResponseEtfRiskValuationMetrics = v.InferOutput<
  typeof GetETFsWorld200ResponseEtfRiskValuationMetricsSchema
>

export const GetETFsWorld200ResponseEtfRiskSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        volatility_measures: v.pipe(
          v.array(GetETFsWorld200ResponseEtfRiskVolatilityMeasuresInnerSchema),
          v.description(
            'Risk and volatility statistics of the fund and its category over different periods',
          ),
        ),
        valuation_metrics: GetETFsWorld200ResponseEtfRiskValuationMetricsSchema,
      }),
    ),
    v.description('Risk metrics of a etf'),
  ),
  v.metadata({ ref: 'GetETFsWorld_200_response_etf_risk' }),
)

export type GetETFsWorld200ResponseEtfRisk = v.InferOutput<
  typeof GetETFsWorld200ResponseEtfRiskSchema
>

export const GetETFsWorld200ResponseEtfCompositionMajorMarketSectorsInnerSchema = v.pipe(
  v.partial(
    v.object({
      sector: v.pipe(
        v.string(),
        v.description('Sector category of a fund exposure'),
        v.metadata({ examples: ['Technology'] }),
      ),
      weight: v.pipe(
        v.number(),
        v.description('Weight of a fund exposure in a sector'),
        v.metadata({ examples: [0.2424] }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetETFsWorld_200_response_etf_composition_major_market_sectors_inner' }),
)

export type GetETFsWorld200ResponseEtfCompositionMajorMarketSectorsInner = v.InferOutput<
  typeof GetETFsWorld200ResponseEtfCompositionMajorMarketSectorsInnerSchema
>

export const GetETFsWorld200ResponseEtfCompositionCountryAllocationInnerSchema = v.pipe(
  v.partial(
    v.object({
      country: v.pipe(
        v.string(),
        v.description('Country name'),
        v.metadata({ examples: ['United Kingdom'] }),
      ),
      allocation: v.pipe(
        v.number(),
        v.description(
          "Percentages of a fund's net assets distributed to securities of the country",
        ),
        v.metadata({ examples: [0.9855] }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetETFsWorld_200_response_etf_composition_country_allocation_inner' }),
)

export type GetETFsWorld200ResponseEtfCompositionCountryAllocationInner = v.InferOutput<
  typeof GetETFsWorld200ResponseEtfCompositionCountryAllocationInnerSchema
>

export const GetETFsWorld200ResponseEtfCompositionAssetAllocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cash: v.pipe(
          v.number(),
          v.description('Percentage of overall portfolio composition in cash'),
          v.metadata({ examples: [0.0004] }),
        ),
        stocks: v.pipe(
          v.number(),
          v.description('Percentage of overall portfolio composition in stocks'),
          v.metadata({ examples: [0.9996] }),
        ),
        preferred_stocks: v.pipe(
          v.number(),
          v.description('Percentage of overall portfolio composition in preferred stocks'),
          v.metadata({ examples: [0] }),
        ),
        convertables: v.pipe(
          v.number(),
          v.description('Percentage of overall portfolio composition in convertable securities'),
          v.metadata({ examples: [0] }),
        ),
        bonds: v.pipe(
          v.number(),
          v.description('Percentage of overall portfolio composition in bond'),
          v.metadata({ examples: [0] }),
        ),
        others: v.pipe(
          v.number(),
          v.description('Percentage of overall portfolio composition in other forms of holding'),
          v.metadata({ examples: [0] }),
        ),
      }),
    ),
    v.description(
      'Asset allocation of a fund by different asset classes and their respective weights',
    ),
  ),
  v.metadata({ ref: 'GetETFsWorld_200_response_etf_composition_asset_allocation' }),
)

export type GetETFsWorld200ResponseEtfCompositionAssetAllocation = v.InferOutput<
  typeof GetETFsWorld200ResponseEtfCompositionAssetAllocationSchema
>

export const GetETFsWorld200ResponseEtfCompositionTopHoldingsInnerSchema = v.pipe(
  v.partial(
    v.object({
      symbol: v.pipe(
        v.string(),
        v.description('Symbol ticker of a holding instrument'),
        v.metadata({ examples: ['AAPL'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of a holding instrument'),
        v.metadata({ examples: ['Apple Inc'] }),
      ),
      exchange: v.pipe(
        v.string(),
        v.description('Exchange where instrument is traded'),
        v.metadata({ examples: ['NASDAQ'] }),
      ),
      mic_code: v.pipe(
        v.string(),
        v.description('Market Identifier Code (MIC) under ISO 10383 standard'),
        v.metadata({ examples: ['XNAS'] }),
      ),
      weight: v.pipe(
        v.number(),
        v.description('Weight of a holding instrument in overall portfolio composition'),
        v.metadata({ examples: [0.0592] }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetETFsWorld_200_response_etf_composition_top_holdings_inner' }),
)

export type GetETFsWorld200ResponseEtfCompositionTopHoldingsInner = v.InferOutput<
  typeof GetETFsWorld200ResponseEtfCompositionTopHoldingsInnerSchema
>

export const GetETFsWorld200ResponseEtfCompositionBondBreakdownAverageMaturitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fund: v.pipe(
          v.number(),
          v.description('Average maturity of bond holding of a fund'),
          v.metadata({ examples: [6.65] }),
        ),
        category: v.pipe(
          v.number(),
          v.description('Average maturity of bond holding of funds in the same category'),
          v.metadata({ examples: [7.81] }),
        ),
      }),
    ),
    v.description('Average credit rating of bond holding of a fund'),
  ),
  v.metadata({ ref: 'GetETFsWorld_200_response_etf_composition_bond_breakdown_average_maturity' }),
)

export type GetETFsWorld200ResponseEtfCompositionBondBreakdownAverageMaturity = v.InferOutput<
  typeof GetETFsWorld200ResponseEtfCompositionBondBreakdownAverageMaturitySchema
>

export const GetETFsWorld200ResponseEtfCompositionBondBreakdownAverageDurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fund: v.pipe(
          v.number(),
          v.description('Average duration of bond holding of a fund'),
          v.metadata({ examples: [5.72] }),
        ),
        category: v.pipe(
          v.number(),
          v.description('Average duration of bond holding of funds in the same category'),
          v.metadata({ examples: [5.64] }),
        ),
      }),
    ),
    v.description('Average duration of bond holding of a fund'),
  ),
  v.metadata({ ref: 'GetETFsWorld_200_response_etf_composition_bond_breakdown_average_duration' }),
)

export type GetETFsWorld200ResponseEtfCompositionBondBreakdownAverageDuration = v.InferOutput<
  typeof GetETFsWorld200ResponseEtfCompositionBondBreakdownAverageDurationSchema
>

export const GetETFsWorld200ResponseEtfCompositionBondBreakdownCreditQualityInnerSchema = v.pipe(
  v.partial(
    v.object({
      grade: v.pipe(
        v.string(),
        v.description('Rating of bond holding of a fund from AAA to below B'),
        v.metadata({ examples: ['AAA'] }),
      ),
      weight: v.pipe(
        v.number(),
        v.description('Weight of bond holding in fund portfolio'),
        v.metadata({ examples: [0] }),
      ),
    }),
  ),
  v.metadata({
    ref: 'GetETFsWorld_200_response_etf_composition_bond_breakdown_credit_quality_inner',
  }),
)

export type GetETFsWorld200ResponseEtfCompositionBondBreakdownCreditQualityInner = v.InferOutput<
  typeof GetETFsWorld200ResponseEtfCompositionBondBreakdownCreditQualityInnerSchema
>

export const GetETFsWorld200ResponseEtfCompositionBondBreakdownSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        average_maturity: GetETFsWorld200ResponseEtfCompositionBondBreakdownAverageMaturitySchema,
        average_duration: GetETFsWorld200ResponseEtfCompositionBondBreakdownAverageDurationSchema,
        credit_quality: v.pipe(
          v.array(GetETFsWorld200ResponseEtfCompositionBondBreakdownCreditQualityInnerSchema),
          v.description(
            'Breakdown of the fund’s bond holdings by credit rating and their respective portfolio weights',
          ),
        ),
      }),
    ),
    v.description('Breakdown of the fund’s portfolio by bond holding characteristics'),
  ),
  v.metadata({ ref: 'GetETFsWorld_200_response_etf_composition_bond_breakdown' }),
)

export type GetETFsWorld200ResponseEtfCompositionBondBreakdown = v.InferOutput<
  typeof GetETFsWorld200ResponseEtfCompositionBondBreakdownSchema
>

export const GetETFsWorld200ResponseEtfCompositionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        major_market_sectors: v.pipe(
          v.array(GetETFsWorld200ResponseEtfCompositionMajorMarketSectorsInnerSchema),
          v.description(
            'Breakdown of the fund’s portfolio by major industry sectors and their respective weights',
          ),
        ),
        country_allocation: v.pipe(
          v.array(GetETFsWorld200ResponseEtfCompositionCountryAllocationInnerSchema),
          v.description(
            'Breakdown of the fund’s portfolio by country and their respective weights',
          ),
        ),
        asset_allocation: GetETFsWorld200ResponseEtfCompositionAssetAllocationSchema,
        top_holdings: v.pipe(
          v.array(GetETFsWorld200ResponseEtfCompositionTopHoldingsInnerSchema),
          v.description(
            'Top holdings of a fund with their respective weights in the overall portfolio composition',
          ),
        ),
        bond_breakdown: GetETFsWorld200ResponseEtfCompositionBondBreakdownSchema,
      }),
    ),
    v.description('Composition of a etf'),
  ),
  v.metadata({ ref: 'GetETFsWorld_200_response_etf_composition' }),
)

export type GetETFsWorld200ResponseEtfComposition = v.InferOutput<
  typeof GetETFsWorld200ResponseEtfCompositionSchema
>

export const GetETFsWorld200ResponseEtfSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        summary: GetETFsWorld200ResponseEtfSummarySchema,
        performance: GetETFsWorld200ResponseEtfPerformanceSchema,
        risk: GetETFsWorld200ResponseEtfRiskSchema,
        composition: GetETFsWorld200ResponseEtfCompositionSchema,
      }),
    ),
    v.description('Etf information'),
  ),
  v.metadata({ ref: 'GetETFsWorld_200_response_etf' }),
)

export type GetETFsWorld200ResponseEtf = v.InferOutput<typeof GetETFsWorld200ResponseEtfSchema>

export const GetETFsWorld200ResponseSchema = v.pipe(
  v.object({
    etf: GetETFsWorld200ResponseEtfSchema,
    status: v.pipe(
      v.string(),
      v.description('Status of the response'),
      v.metadata({ examples: ['ok'] }),
    ),
  }),
  v.metadata({ ref: 'GetETFsWorld_200_response' }),
)

export type GetETFsWorld200Response = v.InferOutput<typeof GetETFsWorld200ResponseSchema>

export const GetETFsWorldComposition200ResponseEtfCompositionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        major_market_sectors: v.pipe(
          v.array(GetETFsWorld200ResponseEtfCompositionMajorMarketSectorsInnerSchema),
          v.description(
            'Breakdown of the fund’s portfolio by major industry sectors and their respective weights',
          ),
        ),
        country_allocation: v.pipe(
          v.array(GetETFsWorld200ResponseEtfCompositionCountryAllocationInnerSchema),
          v.description(
            'Breakdown of the fund’s portfolio by country and their respective weights',
          ),
        ),
        asset_allocation: GetETFsWorld200ResponseEtfCompositionAssetAllocationSchema,
        top_holdings: v.pipe(
          v.array(GetETFsWorld200ResponseEtfCompositionTopHoldingsInnerSchema),
          v.description(
            'Top holdings of a fund with their respective weights in the overall portfolio composition',
          ),
        ),
        bond_breakdown: GetETFsWorld200ResponseEtfCompositionBondBreakdownSchema,
      }),
    ),
    v.description('Composition of a etf'),
  ),
  v.metadata({ ref: 'GetETFsWorldComposition_200_response_etf_composition' }),
)

export type GetETFsWorldComposition200ResponseEtfComposition = v.InferOutput<
  typeof GetETFsWorldComposition200ResponseEtfCompositionSchema
>

export const GetETFsWorldComposition200ResponseEtfSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ composition: GetETFsWorldComposition200ResponseEtfCompositionSchema })),
    v.description('Etf information'),
  ),
  v.metadata({ ref: 'GetETFsWorldComposition_200_response_etf' }),
)

export type GetETFsWorldComposition200ResponseEtf = v.InferOutput<
  typeof GetETFsWorldComposition200ResponseEtfSchema
>

export const GetETFsWorldComposition200ResponseSchema = v.pipe(
  v.object({
    etf: GetETFsWorldComposition200ResponseEtfSchema,
    status: v.pipe(
      v.string(),
      v.description('Status of the response'),
      v.metadata({ examples: ['ok'] }),
    ),
  }),
  v.metadata({ ref: 'GetETFsWorldComposition_200_response' }),
)

export type GetETFsWorldComposition200Response = v.InferOutput<
  typeof GetETFsWorldComposition200ResponseSchema
>

export const GetETFsWorldPerformance200ResponseEtfPerformanceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        trailing_returns: v.pipe(
          v.array(GetETFsWorld200ResponseEtfPerformanceTrailingReturnsInnerSchema),
          v.description(
            'Performance returns of the fund and its category over various trailing time periods',
          ),
        ),
        annual_total_returns: v.pipe(
          v.array(GetETFsWorld200ResponseEtfPerformanceAnnualTotalReturnsInnerSchema),
          v.description('Fund and category total returns (%) for each calendar year'),
        ),
      }),
    ),
    v.description('Detailed performance of a etf'),
  ),
  v.metadata({ ref: 'GetETFsWorldPerformance_200_response_etf_performance' }),
)

export type GetETFsWorldPerformance200ResponseEtfPerformance = v.InferOutput<
  typeof GetETFsWorldPerformance200ResponseEtfPerformanceSchema
>

export const GetETFsWorldPerformance200ResponseEtfSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ performance: GetETFsWorldPerformance200ResponseEtfPerformanceSchema })),
    v.description('Etf information'),
  ),
  v.metadata({ ref: 'GetETFsWorldPerformance_200_response_etf' }),
)

export type GetETFsWorldPerformance200ResponseEtf = v.InferOutput<
  typeof GetETFsWorldPerformance200ResponseEtfSchema
>

export const GetETFsWorldPerformance200ResponseSchema = v.pipe(
  v.object({
    etf: GetETFsWorldPerformance200ResponseEtfSchema,
    status: v.pipe(
      v.string(),
      v.description('Status of the response'),
      v.metadata({ examples: ['ok'] }),
    ),
  }),
  v.metadata({ ref: 'GetETFsWorldPerformance_200_response' }),
)

export type GetETFsWorldPerformance200Response = v.InferOutput<
  typeof GetETFsWorldPerformance200ResponseSchema
>

export const GetETFsWorldRisk200ResponseEtfRiskSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        volatility_measures: v.pipe(
          v.array(GetETFsWorld200ResponseEtfRiskVolatilityMeasuresInnerSchema),
          v.description(
            'Risk and volatility statistics of the fund and its category over different periods',
          ),
        ),
        valuation_metrics: GetETFsWorld200ResponseEtfRiskValuationMetricsSchema,
      }),
    ),
    v.description('Risk metrics of a etf'),
  ),
  v.metadata({ ref: 'GetETFsWorldRisk_200_response_etf_risk' }),
)

export type GetETFsWorldRisk200ResponseEtfRisk = v.InferOutput<
  typeof GetETFsWorldRisk200ResponseEtfRiskSchema
>

export const GetETFsWorldRisk200ResponseEtfSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ risk: GetETFsWorldRisk200ResponseEtfRiskSchema })),
    v.description('Etf information'),
  ),
  v.metadata({ ref: 'GetETFsWorldRisk_200_response_etf' }),
)

export type GetETFsWorldRisk200ResponseEtf = v.InferOutput<
  typeof GetETFsWorldRisk200ResponseEtfSchema
>

export const GetETFsWorldRisk200ResponseSchema = v.pipe(
  v.object({
    etf: GetETFsWorldRisk200ResponseEtfSchema,
    status: v.pipe(
      v.string(),
      v.description('Status of the response'),
      v.metadata({ examples: ['ok'] }),
    ),
  }),
  v.metadata({ ref: 'GetETFsWorldRisk_200_response' }),
)

export type GetETFsWorldRisk200Response = v.InferOutput<typeof GetETFsWorldRisk200ResponseSchema>

export const GetETFsWorldSummary200ResponseEtfSummarySchema = v.pipe(
  v.pipe(
    v.object({
      symbol: v.pipe(
        v.string(),
        v.description('All available fund types segmented by country'),
        v.metadata({ examples: ['IVV'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Fund name'),
        v.metadata({ examples: ['iShares Core S&P 500 ETF'] }),
      ),
      fund_family: v.optional(
        v.pipe(
          v.string(),
          v.description('Investment company that manages the fund'),
          v.metadata({ examples: ['iShares'] }),
        ),
      ),
      fund_type: v.optional(
        v.pipe(
          v.string(),
          v.description('Type of the fund'),
          v.metadata({ examples: ['Large Blend'] }),
        ),
      ),
      currency: v.optional(
        v.pipe(
          v.string(),
          v.description('Currency of fund price'),
          v.metadata({ examples: ['USD'] }),
        ),
      ),
      share_class_inception_date: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The date from which the fund started operations and the returns are calculated',
          ),
          v.metadata({ examples: ['2000-11-13'] }),
        ),
      ),
      ytd_return: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Percentage of profit of the fund since the first trading day of the current calendar year',
          ),
          v.metadata({ examples: [-0.0537] }),
        ),
      ),
      expense_ratio_net: v.optional(
        v.pipe(
          v.number(),
          v.description(
            "Percentage of ETF assets steered toward a fund's operating expenses and fund management fees",
          ),
          v.metadata({ examples: [-0.004] }),
        ),
      ),
      yield: v.optional(
        v.pipe(
          v.number(),
          v.description(
            "Income returned to its investors through interest and dividends generated by the fund's investments",
          ),
          v.metadata({ examples: [0.0133] }),
        ),
      ),
      nav: v.optional(
        v.pipe(
          v.number(),
          v.description('Net Asset Value: fund value minus liabilities'),
          v.metadata({ examples: [413.24] }),
        ),
      ),
      last_price: v.optional(
        v.pipe(
          v.number(),
          v.description('Last price of the fund'),
          v.metadata({ examples: [413.24] }),
        ),
      ),
      turnover_rate: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Percentage rate at which ETF replaces its holdings on investment every year',
          ),
          v.metadata({ examples: [0.04] }),
        ),
      ),
      net_assets: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Total assets of a fund minus its total liabilities'),
          v.metadata({ examples: [753409982464] }),
        ),
      ),
      overview: v.optional(
        v.pipe(
          v.string(),
          v.description('Description of the fund'),
          v.metadata({
            examples: [
              "The investment seeks to track the performance of the Standard & Poor's 500...",
            ],
          }),
        ),
      ),
    }),
    v.description('A brief summary of a ETF'),
  ),
  v.metadata({ ref: 'GetETFsWorldSummary_200_response_etf_summary' }),
)

export type GetETFsWorldSummary200ResponseEtfSummary = v.InferOutput<
  typeof GetETFsWorldSummary200ResponseEtfSummarySchema
>

export const GetETFsWorldSummary200ResponseEtfSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ summary: GetETFsWorldSummary200ResponseEtfSummarySchema })),
    v.description('Etf information'),
  ),
  v.metadata({ ref: 'GetETFsWorldSummary_200_response_etf' }),
)

export type GetETFsWorldSummary200ResponseEtf = v.InferOutput<
  typeof GetETFsWorldSummary200ResponseEtfSchema
>

export const GetETFsWorldSummary200ResponseSchema = v.pipe(
  v.object({
    etf: GetETFsWorldSummary200ResponseEtfSchema,
    status: v.pipe(
      v.string(),
      v.description('Status of the response'),
      v.metadata({ examples: ['ok'] }),
    ),
  }),
  v.metadata({ ref: 'GetETFsWorldSummary_200_response' }),
)

export type GetETFsWorldSummary200Response = v.InferOutput<
  typeof GetETFsWorldSummary200ResponseSchema
>

export const GetExchangeRate200ResponseSchema = v.pipe(
  v.object({
    symbol: v.pipe(
      v.string(),
      v.description('Requested currency symbol'),
      v.metadata({ examples: ['USD/JPY'] }),
    ),
    rate: v.pipe(
      v.number(),
      v.description('Real-time exchange rate for the corresponding symbol'),
      v.metadata({ examples: [105.12] }),
    ),
    timestamp: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp of the rate'),
      v.metadata({ examples: [1602714051] }),
    ),
  }),
  v.metadata({ ref: 'GetExchangeRate_200_response' }),
)

export type GetExchangeRate200Response = v.InferOutput<typeof GetExchangeRate200ResponseSchema>

export const GetExchangeSchedule200ResponseSchema = v.pipe(
  v.object({ data: v.array(ExchangeScheduleResponseItemSchema) }),
  v.metadata({ ref: 'GetExchangeSchedule_200_response' }),
)

export type GetExchangeSchedule200Response = v.InferOutput<
  typeof GetExchangeSchedule200ResponseSchema
>

export const GetExchanges200ResponseSchema = v.pipe(
  v.object({
    data: v.pipe(v.array(ExchangesResponseItemSchema), v.description('List of exchanges')),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetExchanges_200_response' }),
)

export type GetExchanges200Response = v.InferOutput<typeof GetExchanges200ResponseSchema>

export const GetTimeSeriesExp200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['EXP - Exponential'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesExp_200_response_meta_indicator' }),
)

export type GetTimeSeriesExp200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesExp200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesExp200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesExp200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesExp_200_response_meta' }),
)

export type GetTimeSeriesExp200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesExp200ResponseMetaSchema
>

export const GetTimeSeriesExp200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    exp: v.pipe(
      v.string(),
      v.description('Exp value'),
      v.metadata({ examples: ['2.0649375034375067e+87'] }),
    ),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesExp_200_response_values_inner' }),
)

export type GetTimeSeriesExp200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesExp200ResponseValuesInnerSchema
>

export const GetTimeSeriesExp200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesExp200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesExp200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesExp_200_response' }),
)

export type GetTimeSeriesExp200Response = v.InferOutput<typeof GetTimeSeriesExp200ResponseSchema>

export const GetTimeSeriesFloor200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['FLOOR - FLOOR'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesFloor_200_response_meta_indicator' }),
)

export type GetTimeSeriesFloor200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesFloor200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesFloor200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesFloor200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesFloor_200_response_meta' }),
)

export type GetTimeSeriesFloor200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesFloor200ResponseMetaSchema
>

export const GetTimeSeriesFloor200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    floor: v.pipe(v.string(), v.description('Floor value'), v.metadata({ examples: ['201.0'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesFloor_200_response_values_inner' }),
)

export type GetTimeSeriesFloor200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesFloor200ResponseValuesInnerSchema
>

export const GetTimeSeriesFloor200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesFloor200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesFloor200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesFloor_200_response' }),
)

export type GetTimeSeriesFloor200Response = v.InferOutput<
  typeof GetTimeSeriesFloor200ResponseSchema
>

export const GetForexPairs200ResponseSchema = v.pipe(
  v.object({
    count: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Count'),
      v.metadata({ examples: [100] }),
    ),
    data: v.pipe(v.array(ForexResponseItemSchema), v.description('List of forex pairs')),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetForexPairs_200_response' }),
)

export type GetForexPairs200Response = v.InferOutput<typeof GetForexPairs200ResponseSchema>

export const GetFundHolders200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.object({
      symbol: v.pipe(
        v.string(),
        v.description('Ticker symbol of instrument'),
        v.metadata({ examples: ['AAPL'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of symbol'),
        v.metadata({ examples: ['Apple Inc'] }),
      ),
      currency: v.pipe(
        v.string(),
        v.description('Currency of the instrument according to the ISO 4217 standard'),
        v.metadata({ examples: ['USD'] }),
      ),
      exchange: v.pipe(
        v.string(),
        v.description('Exchange where instrument is traded'),
        v.metadata({ examples: ['NASDAQ'] }),
      ),
      mic_code: v.pipe(
        v.string(),
        v.description('Market identifier code (MIC) under ISO 10383 standard'),
        v.metadata({ examples: ['XNAS'] }),
      ),
      exchange_timezone: v.pipe(
        v.string(),
        v.description('Timezone of the exchange'),
        v.metadata({ examples: ['America/New_York'] }),
      ),
    }),
    v.description('Meta information about the financial instrument'),
  ),
  v.metadata({ ref: 'GetFundHolders_200_response_meta' }),
)

export type GetFundHolders200ResponseMeta = v.InferOutput<
  typeof GetFundHolders200ResponseMetaSchema
>

export const GetFundHolders200ResponseSchema = v.pipe(
  v.object({
    meta: GetFundHolders200ResponseMetaSchema,
    fund_holders: v.pipe(
      v.array(FundHolderItemSchema),
      v.description('List of fund holders for the financial instrument'),
    ),
  }),
  v.metadata({ ref: 'GetFundHolders_200_response' }),
)

export type GetFundHolders200Response = v.InferOutput<typeof GetFundHolders200ResponseSchema>

export const GetFunds200ResponseResultSchema = v.pipe(
  v.object({
    count: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Total number of matching instruments'),
      v.metadata({ examples: [84799] }),
    ),
    list: v.pipe(v.array(FundResponseItemSchema), v.description('List of funds')),
  }),
  v.metadata({ ref: 'GetFunds_200_response_result' }),
)

export type GetFunds200ResponseResult = v.InferOutput<typeof GetFunds200ResponseResultSchema>

export const GetFunds200ResponseSchema = v.pipe(
  v.object({
    result: GetFunds200ResponseResultSchema,
    status: v.pipe(
      v.string(),
      v.description('Status of the response'),
      v.metadata({ examples: ['ok'] }),
    ),
  }),
  v.metadata({ ref: 'GetFunds_200_response' }),
)

export type GetFunds200Response = v.InferOutput<typeof GetFunds200ResponseSchema>

export const GetGrowthEstimates200ResponseGrowthEstimatesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        current_quarter: v.pipe(
          v.number(),
          v.description(
            'Estimated EPS growth for the current quarter vs a year ago, as a decimal (0.1 = 10%)',
          ),
          v.metadata({ examples: [0.016] }),
        ),
        next_quarter: v.pipe(
          v.number(),
          v.description(
            'Estimated EPS growth for the next quarter vs a year ago, as a decimal (0.1 = 10%)',
          ),
          v.metadata({ examples: [0.01] }),
        ),
        current_year: v.pipe(
          v.number(),
          v.description(
            'Estimated EPS growth for the current fiscal year vs a year ago, as a decimal (0.1 = 10%)',
          ),
          v.metadata({ examples: [0.087] }),
        ),
        next_year: v.pipe(
          v.number(),
          v.description(
            'Estimated EPS growth for the next fiscal year vs a year ago, as a decimal (0.1 = 10%)',
          ),
          v.metadata({ examples: [0.055999998] }),
        ),
        next_5_years_pa: v.pipe(
          v.number(),
          v.description(
            "Estimated annual EPS growth over the next 5 years, as a decimal (0.1 = 10%). Derived from consensus EPS estimates for the current and next fiscal year, converging to the company's historical 5-year growth; not a separate long-term analyst consensus. `null` if fewer than 3 analysts cover the company.",
          ),
          v.metadata({ examples: [0.094799995] }),
        ),
        past_5_years_pa: v.pipe(
          v.number(),
          v.description('Annual EPS growth over the past 5 years, as a decimal (0.1 = 10%)'),
          v.metadata({ examples: [0.23867] }),
        ),
      }),
    ),
    v.description('Growth estimates data'),
  ),
  v.metadata({ ref: 'GetGrowthEstimates_200_response_growth_estimates' }),
)

export type GetGrowthEstimates200ResponseGrowthEstimates = v.InferOutput<
  typeof GetGrowthEstimates200ResponseGrowthEstimatesSchema
>

export const GetGrowthEstimates200ResponseSchema = v.pipe(
  v.object({
    meta: GetEarningsEstimate200ResponseMetaSchema,
    growth_estimates: v.optional(GetGrowthEstimates200ResponseGrowthEstimatesSchema),
    status: v.pipe(
      v.string(),
      v.description('Status of the request'),
      v.metadata({ examples: ['ok'] }),
    ),
  }),
  v.metadata({ ref: 'GetGrowthEstimates_200_response' }),
)

export type GetGrowthEstimates200Response = v.InferOutput<
  typeof GetGrowthEstimates200ResponseSchema
>

export const GetTimeSeriesHeikinashiCandles200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['HEIKINASHICANDLES - Heikin-Ashi Candles'] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesHeikinashiCandles_200_response_meta_indicator' }),
)

export type GetTimeSeriesHeikinashiCandles200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesHeikinashiCandles200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesHeikinashiCandles200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(
        v.object({ indicator: GetTimeSeriesHeikinashiCandles200ResponseMetaIndicatorSchema }),
      ),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesHeikinashiCandles_200_response_meta' }),
)

export type GetTimeSeriesHeikinashiCandles200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesHeikinashiCandles200ResponseMetaSchema
>

export const GetTimeSeriesHeikinashiCandles200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    heikinhighs: v.pipe(
      v.string(),
      v.description('Heikin-Ashi highs value'),
      v.metadata({ examples: ['201.25599'] }),
    ),
    heikinopens: v.pipe(
      v.string(),
      v.description('Heikin-Ashi opens value'),
      v.metadata({ examples: ['200.9825'] }),
    ),
    heikincloses: v.pipe(
      v.string(),
      v.description('Heikin-Ashi closes value'),
      v.metadata({ examples: ['201.02449'] }),
    ),
    heikinlows: v.pipe(
      v.string(),
      v.description('Heikin-Ashi lows value'),
      v.metadata({ examples: ['200.85199'] }),
    ),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesHeikinashiCandles_200_response_values_inner' }),
)

export type GetTimeSeriesHeikinashiCandles200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesHeikinashiCandles200ResponseValuesInnerSchema
>

export const GetTimeSeriesHeikinashiCandles200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesHeikinashiCandles200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesHeikinashiCandles200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesHeikinashiCandles_200_response' }),
)

export type GetTimeSeriesHeikinashiCandles200Response = v.InferOutput<
  typeof GetTimeSeriesHeikinashiCandles200ResponseSchema
>

export const GetTimeSeriesHlc3200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['HLC3 - High, Low, Close Average Values'] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesHlc3_200_response_meta_indicator' }),
)

export type GetTimeSeriesHlc3200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesHlc3200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesHlc3200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesHlc3200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesHlc3_200_response_meta' }),
)

export type GetTimeSeriesHlc3200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesHlc3200ResponseMetaSchema
>

export const GetTimeSeriesHlc3200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    hlc3: v.pipe(v.string(), v.description('hlc3 value'), v.metadata({ examples: ['201.05266'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesHlc3_200_response_values_inner' }),
)

export type GetTimeSeriesHlc3200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesHlc3200ResponseValuesInnerSchema
>

export const GetTimeSeriesHlc3200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesHlc3200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesHlc3200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesHlc3_200_response' }),
)

export type GetTimeSeriesHlc3200Response = v.InferOutput<typeof GetTimeSeriesHlc3200ResponseSchema>

export const GetTimeSeriesHtDcPeriod200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['HT_DCPERIOD - Hilbert Transform Dominant Cycle Period'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesHtDcPeriod_200_response_meta_indicator' }),
)

export type GetTimeSeriesHtDcPeriod200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesHtDcPeriod200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesHtDcPeriod200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesHtDcPeriod200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesHtDcPeriod_200_response_meta' }),
)

export type GetTimeSeriesHtDcPeriod200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesHtDcPeriod200ResponseMetaSchema
>

export const GetTimeSeriesHtDcPeriod200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    ht_dcperiod: v.pipe(
      v.string(),
      v.description('ht_dcperiod value'),
      v.metadata({ examples: ['28.12565'] }),
    ),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesHtDcPeriod_200_response_values_inner' }),
)

export type GetTimeSeriesHtDcPeriod200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesHtDcPeriod200ResponseValuesInnerSchema
>

export const GetTimeSeriesHtDcPeriod200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesHtDcPeriod200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesHtDcPeriod200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesHtDcPeriod_200_response' }),
)

export type GetTimeSeriesHtDcPeriod200Response = v.InferOutput<
  typeof GetTimeSeriesHtDcPeriod200ResponseSchema
>

export const GetTimeSeriesHtDcPhase200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['HT_DCPHASE - Hilbert Transform Dominant Cycle Phase'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesHtDcPhase_200_response_meta_indicator' }),
)

export type GetTimeSeriesHtDcPhase200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesHtDcPhase200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesHtDcPhase200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesHtDcPhase200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesHtDcPhase_200_response_meta' }),
)

export type GetTimeSeriesHtDcPhase200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesHtDcPhase200ResponseMetaSchema
>

export const GetTimeSeriesHtDcPhase200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    ht_dcphase: v.pipe(
      v.string(),
      v.description('HT_DCPHASE value'),
      v.metadata({ examples: ['-38.50975'] }),
    ),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesHtDcPhase_200_response_values_inner' }),
)

export type GetTimeSeriesHtDcPhase200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesHtDcPhase200ResponseValuesInnerSchema
>

export const GetTimeSeriesHtDcPhase200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesHtDcPhase200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesHtDcPhase200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesHtDcPhase_200_response' }),
)

export type GetTimeSeriesHtDcPhase200Response = v.InferOutput<
  typeof GetTimeSeriesHtDcPhase200ResponseSchema
>

export const GetTimeSeriesHtPhasor200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['HT_PHASOR - Hilbert Transform Phasor Components'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesHtPhasor_200_response_meta_indicator' }),
)

export type GetTimeSeriesHtPhasor200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesHtPhasor200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesHtPhasor200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesHtPhasor200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesHtPhasor_200_response_meta' }),
)

export type GetTimeSeriesHtPhasor200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesHtPhasor200ResponseMetaSchema
>

export const GetTimeSeriesHtPhasor200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    in_phase: v.pipe(
      v.string(),
      v.description('In_phase value'),
      v.metadata({ examples: ['-0.56826'] }),
    ),
    quadrature: v.pipe(
      v.string(),
      v.description('Quadrature value'),
      v.metadata({ examples: ['-0.43318'] }),
    ),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesHtPhasor_200_response_values_inner' }),
)

export type GetTimeSeriesHtPhasor200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesHtPhasor200ResponseValuesInnerSchema
>

export const GetTimeSeriesHtPhasor200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesHtPhasor200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesHtPhasor200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesHtPhasor_200_response' }),
)

export type GetTimeSeriesHtPhasor200Response = v.InferOutput<
  typeof GetTimeSeriesHtPhasor200ResponseSchema
>

export const GetTimeSeriesHtSine200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['HT_SINE - Hilbert Transform SineWave'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesHtSine_200_response_meta_indicator' }),
)

export type GetTimeSeriesHtSine200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesHtSine200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesHtSine200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesHtSine200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesHtSine_200_response_meta' }),
)

export type GetTimeSeriesHtSine200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesHtSine200ResponseMetaSchema
>

export const GetTimeSeriesHtSine200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    ht_sine: v.pipe(
      v.string(),
      v.description('ht_sine value'),
      v.metadata({ examples: ['-0.62265'] }),
    ),
    ht_leadsine: v.pipe(
      v.string(),
      v.description('ht_leadsine value'),
      v.metadata({ examples: ['0.11303'] }),
    ),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesHtSine_200_response_values_inner' }),
)

export type GetTimeSeriesHtSine200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesHtSine200ResponseValuesInnerSchema
>

export const GetTimeSeriesHtSine200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesHtSine200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesHtSine200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesHtSine_200_response' }),
)

export type GetTimeSeriesHtSine200Response = v.InferOutput<
  typeof GetTimeSeriesHtSine200ResponseSchema
>

export const GetTimeSeriesHtTrendline200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['HT_TRENDLINE - Hilbert Transform Instantaneous Trendline'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesHtTrendline_200_response_meta_indicator' }),
)

export type GetTimeSeriesHtTrendline200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesHtTrendline200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesHtTrendline200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesHtTrendline200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesHtTrendline_200_response_meta' }),
)

export type GetTimeSeriesHtTrendline200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesHtTrendline200ResponseMetaSchema
>

export const GetTimeSeriesHtTrendline200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    ht_trendline: v.pipe(
      v.string(),
      v.description('HT_TRENDLINE value'),
      v.metadata({ examples: ['202.26597'] }),
    ),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesHtTrendline_200_response_values_inner' }),
)

export type GetTimeSeriesHtTrendline200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesHtTrendline200ResponseValuesInnerSchema
>

export const GetTimeSeriesHtTrendline200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesHtTrendline200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesHtTrendline200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesHtTrendline_200_response' }),
)

export type GetTimeSeriesHtTrendline200Response = v.InferOutput<
  typeof GetTimeSeriesHtTrendline200ResponseSchema
>

export const GetTimeSeriesHtTrendMode200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['HT_TRENDMODE - Hilbert Transform Trend vs Cycle Mode'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesHtTrendMode_200_response_meta_indicator' }),
)

export type GetTimeSeriesHtTrendMode200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesHtTrendMode200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesHtTrendMode200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesHtTrendMode200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesHtTrendMode_200_response_meta' }),
)

export type GetTimeSeriesHtTrendMode200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesHtTrendMode200ResponseMetaSchema
>

export const GetTimeSeriesHtTrendMode200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    ht_trendmode: v.pipe(
      v.string(),
      v.description('ht_trendmode value'),
      v.metadata({ examples: ['0'] }),
    ),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesHtTrendMode_200_response_values_inner' }),
)

export type GetTimeSeriesHtTrendMode200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesHtTrendMode200ResponseValuesInnerSchema
>

export const GetTimeSeriesHtTrendMode200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesHtTrendMode200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesHtTrendMode200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesHtTrendMode_200_response' }),
)

export type GetTimeSeriesHtTrendMode200Response = v.InferOutput<
  typeof GetTimeSeriesHtTrendMode200ResponseSchema
>

export const GetTimeSeriesIchimoku200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['ICHIMOKU - Ichimoku Kinkō Hyō'] }),
      ),
      conversion_line_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The time period used for generating the conversation line'),
        v.metadata({ examples: [9] }),
      ),
      base_line_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The time period used for generating the base line'),
        v.metadata({ examples: [26] }),
      ),
      leading_span_b_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The time period used for generating the leading span B line'),
        v.metadata({ examples: [52] }),
      ),
      lagging_span_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The time period used for generating the lagging span line'),
        v.metadata({ examples: [26] }),
      ),
      include_ahead_span_period: v.pipe(
        v.boolean(),
        v.description('Indicates whether to include ahead span period'),
        v.metadata({ examples: [true] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesIchimoku_200_response_meta_indicator' }),
)

export type GetTimeSeriesIchimoku200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesIchimoku200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesIchimoku200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesIchimoku200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesIchimoku_200_response_meta' }),
)

export type GetTimeSeriesIchimoku200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesIchimoku200ResponseMetaSchema
>

export const GetTimeSeriesIchimoku200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    tenkan_sen: v.optional(
      v.pipe(v.string(), v.description('Tenkan-sen value'), v.metadata({ examples: ['200.33'] })),
    ),
    kijun_sen: v.optional(
      v.pipe(v.string(), v.description('Kijun-sen value'), v.metadata({ examples: ['201.42'] })),
    ),
    senkou_span_a: v.pipe(
      v.string(),
      v.description('Senkou span A value'),
      v.metadata({ examples: ['201.49'] }),
    ),
    senkou_span_b: v.pipe(
      v.string(),
      v.description('Senkou span B value'),
      v.metadata({ examples: ['200.35501'] }),
    ),
    chikou_span: v.optional(
      v.pipe(
        v.string(),
        v.description('Chikou span value'),
        v.metadata({ examples: ['199.95499'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesIchimoku_200_response_values_inner' }),
)

export type GetTimeSeriesIchimoku200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesIchimoku200ResponseValuesInnerSchema
>

export const GetTimeSeriesIchimoku200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesIchimoku200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesIchimoku200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesIchimoku_200_response' }),
)

export type GetTimeSeriesIchimoku200Response = v.InferOutput<
  typeof GetTimeSeriesIchimoku200ResponseSchema
>

export const GetIncomeStatement200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.object({
      symbol: v.pipe(
        v.string(),
        v.description('Symbol ticker of the instrument'),
        v.metadata({ examples: ['AAPL'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of the company'),
        v.metadata({ examples: ['Apple Inc'] }),
      ),
      currency: v.pipe(
        v.string(),
        v.description('Currency of the instrument according to the ISO 4217 standard'),
        v.metadata({ examples: ['USD'] }),
      ),
      exchange: v.pipe(
        v.string(),
        v.description('Exchange where the instrument is traded'),
        v.metadata({ examples: ['NASDAQ'] }),
      ),
      mic_code: v.pipe(
        v.string(),
        v.description('Market identifier code (MIC) under ISO 10383 standard'),
        v.metadata({ examples: ['XNAS'] }),
      ),
      exchange_timezone: v.pipe(
        v.string(),
        v.description('Exchange timezone'),
        v.metadata({ examples: ['America/New_York'] }),
      ),
      period: v.pipe(
        v.string(),
        v.description('Period of the income statement (Annual or Quarterly)'),
        v.metadata({ examples: ['Quarterly'] }),
      ),
    }),
    v.description('Meta information about the instrument'),
  ),
  v.metadata({ ref: 'GetIncomeStatement_200_response_meta' }),
)

export type GetIncomeStatement200ResponseMeta = v.InferOutput<
  typeof GetIncomeStatement200ResponseMetaSchema
>

export const GetIncomeStatement200ResponseSchema = v.pipe(
  v.object({
    meta: GetIncomeStatement200ResponseMetaSchema,
    income_statement: v.optional(
      v.pipe(v.array(IncomeStatementBlockSchema), v.description('Income statement data')),
    ),
  }),
  v.metadata({ ref: 'GetIncomeStatement_200_response' }),
)

export type GetIncomeStatement200Response = v.InferOutput<
  typeof GetIncomeStatement200ResponseSchema
>

export const GetIncomeStatementConsolidated200ResponseSchema = v.pipe(
  v.partial(
    v.object({
      income_statement: v.pipe(
        v.array(IncomeStatementItemSchema),
        v.description('Income statement data'),
      ),
      status: v.pipe(
        v.string(),
        v.description('Response status'),
        v.metadata({ examples: ['ok'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetIncomeStatementConsolidated_200_response' }),
)

export type GetIncomeStatementConsolidated200Response = v.InferOutput<
  typeof GetIncomeStatementConsolidated200ResponseSchema
>

export const GetInsiderTransactions200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.object({
      symbol: v.pipe(
        v.string(),
        v.description('Ticker symbol of instrument'),
        v.metadata({ examples: ['AAPL'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of the company'),
        v.metadata({ examples: ['Apple Inc'] }),
      ),
      currency: v.pipe(
        v.string(),
        v.description('Currency of the instrument according to the ISO 4217 standard'),
        v.metadata({ examples: ['USD'] }),
      ),
      exchange: v.pipe(
        v.string(),
        v.description('Exchange where instrument is traded'),
        v.metadata({ examples: ['NASDAQ'] }),
      ),
      mic_code: v.pipe(
        v.string(),
        v.description('Market identifier code (MIC) under ISO 10383 standard'),
        v.metadata({ examples: ['XNAS'] }),
      ),
      exchange_timezone: v.pipe(
        v.string(),
        v.description('Timezone of the exchange'),
        v.metadata({ examples: ['America/New_York'] }),
      ),
    }),
    v.description('Metadata about the instrument'),
  ),
  v.metadata({ ref: 'GetInsiderTransactions_200_response_meta' }),
)

export type GetInsiderTransactions200ResponseMeta = v.InferOutput<
  typeof GetInsiderTransactions200ResponseMetaSchema
>

export const GetInsiderTransactions200ResponseInsiderTransactionsInnerSchema = v.pipe(
  v.object({
    full_name: v.pipe(
      v.string(),
      v.description(
        'Full name of an individual, including first name, middle name, last name, and suffix',
      ),
      v.metadata({ examples: ['ADAMS KATHERINE L'] }),
    ),
    position: v.pipe(
      v.string(),
      v.description('Job position of insider'),
      v.metadata({ examples: ['General Counsel'] }),
    ),
    date_reported: v.pipe(
      v.string(),
      v.description('Date the transaction was reported'),
      v.metadata({ examples: ['2021-05-03'] }),
    ),
    is_direct: v.optional(
      v.pipe(
        v.boolean(),
        v.description('`true` if direct, `false` if indirect'),
        v.metadata({ examples: [true] }),
      ),
    ),
    shares: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('As per report the number of shares acquired or disposed of the transaction'),
        v.metadata({ examples: [17000] }),
      ),
    ),
    value: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Represents the value of transaction, calculated as price multiplied by the volume',
        ),
        v.metadata({ examples: [2257631] }),
      ),
    ),
    description: v.pipe(
      v.string(),
      v.description('Exact price or price range of the transaction if available'),
      v.metadata({ examples: ['Sale at price 132.57 - 133.93 per share.'] }),
    ),
  }),
  v.metadata({ ref: 'GetInsiderTransactions_200_response_insider_transactions_inner' }),
)

export type GetInsiderTransactions200ResponseInsiderTransactionsInner = v.InferOutput<
  typeof GetInsiderTransactions200ResponseInsiderTransactionsInnerSchema
>

export const GetInsiderTransactions200ResponseSchema = v.pipe(
  v.object({
    meta: GetInsiderTransactions200ResponseMetaSchema,
    insider_transactions: v.pipe(
      v.array(GetInsiderTransactions200ResponseInsiderTransactionsInnerSchema),
      v.description('List of insider transactions'),
    ),
  }),
  v.metadata({ ref: 'GetInsiderTransactions_200_response' }),
)

export type GetInsiderTransactions200Response = v.InferOutput<
  typeof GetInsiderTransactions200ResponseSchema
>

export const GetInstitutionalHolders200ResponseSchema = v.pipe(
  v.object({
    meta: GetFundHolders200ResponseMetaSchema,
    institutional_holders: v.pipe(
      v.array(InstitutionalHolderItemSchema),
      v.description('List of institutional holders for the financial instrument'),
    ),
  }),
  v.metadata({ ref: 'GetInstitutionalHolders_200_response' }),
)

export type GetInstitutionalHolders200Response = v.InferOutput<
  typeof GetInstitutionalHolders200ResponseSchema
>

export const GetInstrumentType200ResponseSchema = v.pipe(
  v.object({
    result: v.pipe(
      v.array(v.string()),
      v.description('List of instrument types available at Twelve Data API.'),
      v.metadata({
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
    ),
    status: v.pipe(
      v.string(),
      v.description('Status of the response'),
      v.metadata({ examples: ['ok'] }),
    ),
  }),
  v.metadata({ ref: 'GetInstrumentType_200_response' }),
)

export type GetInstrumentType200Response = v.InferOutput<typeof GetInstrumentType200ResponseSchema>

export const GetIntervals200ResponseSchema = v.pipe(
  v.object({
    data: v.pipe(
      v.array(v.string()),
      v.description('List of available intervals'),
      v.metadata({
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
    ),
    status: v.pipe(
      v.string(),
      v.description('Status of the response'),
      v.metadata({ examples: ['ok'] }),
    ),
  }),
  v.metadata({ ref: 'GetIntervals_200_response' }),
)

export type GetIntervals200Response = v.InferOutput<typeof GetIntervals200ResponseSchema>

export const GetIpoCalendar200ResponseValueInnerSchema = v.pipe(
  v.object({
    symbol: v.pipe(
      v.string(),
      v.description('Ticker of the company'),
      v.metadata({ examples: ['DWACU'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Name of the company'),
      v.metadata({ examples: ['Digital World Acquisition Corp.'] }),
    ),
    exchange: v.pipe(
      v.string(),
      v.description('Exchange name where the company is listed'),
      v.metadata({ examples: ['NASDAQ'] }),
    ),
    mic_code: v.pipe(
      v.string(),
      v.description('Market Identifier Code (MIC) under ISO 10383 standard'),
      v.metadata({ examples: ['XNAS'] }),
    ),
    price_range_low: v.optional(
      v.pipe(
        v.number(),
        v.description('The lower bound of stock price range if available'),
        v.metadata({ examples: [10] }),
      ),
    ),
    price_range_high: v.optional(
      v.pipe(
        v.number(),
        v.description('The upper bound of stock price range if available'),
        v.metadata({ examples: [10] }),
      ),
    ),
    offer_price: v.optional(
      v.pipe(
        v.number(),
        v.description('Initial offer price if available'),
        v.metadata({ examples: [0] }),
      ),
    ),
    currency: v.pipe(
      v.string(),
      v.description('Currency of the stock'),
      v.metadata({ examples: ['USD'] }),
    ),
    shares: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of shares, if available'),
        v.metadata({ examples: [0] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetIpoCalendar_200_response_value_inner' }),
)

export type GetIpoCalendar200ResponseValueInner = v.InferOutput<
  typeof GetIpoCalendar200ResponseValueInnerSchema
>

export const GetTimeSeriesKama200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ["KAMA - Kaufman's Adaptive Moving Average"] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of periods to average over'),
        v.metadata({ examples: [9] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesKama_200_response_meta_indicator' }),
)

export type GetTimeSeriesKama200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesKama200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesKama200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesKama200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesKama_200_response_meta' }),
)

export type GetTimeSeriesKama200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesKama200ResponseMetaSchema
>

export const GetTimeSeriesKama200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    kama: v.pipe(v.string(), v.description('Kama value'), v.metadata({ examples: ['201.06741'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesKama_200_response_values_inner' }),
)

export type GetTimeSeriesKama200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesKama200ResponseValuesInnerSchema
>

export const GetTimeSeriesKama200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesKama200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesKama200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesKama_200_response' }),
)

export type GetTimeSeriesKama200Response = v.InferOutput<typeof GetTimeSeriesKama200ResponseSchema>

export const GetTimeSeriesKeltner200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['KELTNER - Keltner Channels'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of periods to average over'),
        v.metadata({ examples: [20] }),
      ),
      atr_time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The time period used for calculating the Average True Range'),
        v.metadata({ examples: [10] }),
      ),
      multiplier: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description("The factor used to adjust the indicator's sensitivity"),
        v.metadata({ examples: [2] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
      ma_type: v.pipe(
        v.string(),
        v.description('The type of moving average used'),
        v.metadata({ examples: ['SMA'] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesKeltner_200_response_meta_indicator' }),
)

export type GetTimeSeriesKeltner200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesKeltner200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesKeltner200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesKeltner200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesKeltner_200_response_meta' }),
)

export type GetTimeSeriesKeltner200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesKeltner200ResponseMetaSchema
>

export const GetTimeSeriesKeltner200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    upper_line: v.pipe(
      v.string(),
      v.description('Upper line value'),
      v.metadata({ examples: ['202.25298'] }),
    ),
    middle_line: v.pipe(
      v.string(),
      v.description('Middle line value'),
      v.metadata({ examples: ['201.80985'] }),
    ),
    lower_line: v.pipe(
      v.string(),
      v.description('Lower line value'),
      v.metadata({ examples: ['201.36672'] }),
    ),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesKeltner_200_response_values_inner' }),
)

export type GetTimeSeriesKeltner200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesKeltner200ResponseValuesInnerSchema
>

export const GetTimeSeriesKeltner200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesKeltner200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesKeltner200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesKeltner_200_response' }),
)

export type GetTimeSeriesKeltner200Response = v.InferOutput<
  typeof GetTimeSeriesKeltner200ResponseSchema
>

export const GetKeyExecutives200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.object({
      symbol: v.pipe(
        v.string(),
        v.description('Ticker symbol of instrument'),
        v.metadata({ examples: ['AAPL'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of the company'),
        v.metadata({ examples: ['Apple Inc'] }),
      ),
      currency: v.pipe(
        v.string(),
        v.description('Currency code in which the instrument is denominated'),
        v.metadata({ examples: ['USD'] }),
      ),
      exchange: v.pipe(
        v.string(),
        v.description('Exchange where instrument is traded'),
        v.metadata({ examples: ['NASDAQ'] }),
      ),
      mic_code: v.pipe(
        v.string(),
        v.description('Market identifier code (MIC) under ISO 10383 standard'),
        v.metadata({ examples: ['XNAS'] }),
      ),
      exchange_timezone: v.pipe(
        v.string(),
        v.description('Timezone of the exchange'),
        v.metadata({ examples: ['America/New_York'] }),
      ),
    }),
    v.description('Meta information about the instrument'),
  ),
  v.metadata({ ref: 'GetKeyExecutives_200_response_meta' }),
)

export type GetKeyExecutives200ResponseMeta = v.InferOutput<
  typeof GetKeyExecutives200ResponseMetaSchema
>

export const GetKeyExecutives200ResponseKeyExecutivesInnerSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description(
        'Full name of an executive, including first name, middle name, last name, and suffix',
      ),
      v.metadata({ examples: ['Mr. Timothy D. Cook'] }),
    ),
    title: v.pipe(
      v.string(),
      v.description('Refers to job title'),
      v.metadata({ examples: ['CEO & Director'] }),
    ),
    age: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Current age of an executive if available'),
        v.metadata({ examples: [59] }),
      ),
    ),
    year_born: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Year of birth of an executive if available'),
        v.metadata({ examples: [1961] }),
      ),
    ),
    pay: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Total salary of an executive if available'),
        v.metadata({ examples: [14769259] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetKeyExecutives_200_response_key_executives_inner' }),
)

export type GetKeyExecutives200ResponseKeyExecutivesInner = v.InferOutput<
  typeof GetKeyExecutives200ResponseKeyExecutivesInnerSchema
>

export const GetKeyExecutives200ResponseSchema = v.pipe(
  v.object({
    meta: GetKeyExecutives200ResponseMetaSchema,
    key_executives: v.optional(
      v.pipe(
        v.array(GetKeyExecutives200ResponseKeyExecutivesInnerSchema),
        v.description('List of key executives'),
      ),
    ),
  }),
  v.metadata({ ref: 'GetKeyExecutives_200_response' }),
)

export type GetKeyExecutives200Response = v.InferOutput<typeof GetKeyExecutives200ResponseSchema>

export const GetTimeSeriesKst200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['KST - Know Sure Thing'] }),
      ),
      roc_period_1: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The time period for the first Rate of Change calculation'),
        v.metadata({ examples: [10] }),
      ),
      roc_period_2: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The time period for the second Rate of Change calculation'),
        v.metadata({ examples: [15] }),
      ),
      roc_period_3: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The time period for the third Rate of Change calculation'),
        v.metadata({ examples: [20] }),
      ),
      roc_period_4: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The time period for the forth Rate of Change calculation'),
        v.metadata({ examples: [30] }),
      ),
      sma_period_1: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The time period for the first Simple Moving Average'),
        v.metadata({ examples: [10] }),
      ),
      sma_period_2: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The time period for the second Simple Moving Average'),
        v.metadata({ examples: [10] }),
      ),
      sma_period_3: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The time period for the third Simple Moving Average'),
        v.metadata({ examples: [10] }),
      ),
      sma_period_4: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The time period for the forth Simple Moving Average'),
        v.metadata({ examples: [15] }),
      ),
      signal_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The time period used for generating the signal line'),
        v.metadata({ examples: [9] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesKst_200_response_meta_indicator' }),
)

export type GetTimeSeriesKst200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesKst200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesKst200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesKst200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesKst_200_response_meta' }),
)

export type GetTimeSeriesKst200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesKst200ResponseMetaSchema
>

export const GetTimeSeriesKst200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    kst: v.pipe(v.string(), v.description('KST value'), v.metadata({ examples: ['-4.58644'] })),
    kst_signal: v.pipe(
      v.string(),
      v.description('KST signal value'),
      v.metadata({ examples: ['-2.05236'] }),
    ),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesKst_200_response_values_inner' }),
)

export type GetTimeSeriesKst200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesKst200ResponseValuesInnerSchema
>

export const GetTimeSeriesKst200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesKst200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesKst200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesKst_200_response' }),
)

export type GetTimeSeriesKst200Response = v.InferOutput<typeof GetTimeSeriesKst200ResponseSchema>

export const GetLastChanges200ResponsePaginationSchema = v.pipe(
  v.pipe(
    v.object({
      current_page: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Current page number'),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Records per page'),
        v.metadata({ examples: [30] }),
      ),
    }),
    v.description('Pagination information'),
  ),
  v.metadata({ ref: 'GetLastChanges_200_response_pagination' }),
)

export type GetLastChanges200ResponsePagination = v.InferOutput<
  typeof GetLastChanges200ResponsePaginationSchema
>

export const GetLastChanges200ResponseSchema = v.pipe(
  v.object({
    pagination: GetLastChanges200ResponsePaginationSchema,
    data: v.pipe(
      v.array(LastChangeResponseItemSchema),
      v.description('Data contains the list of last changes'),
    ),
  }),
  v.metadata({ ref: 'GetLastChanges_200_response' }),
)

export type GetLastChanges200Response = v.InferOutput<typeof GetLastChanges200ResponseSchema>

export const GetTimeSeriesLinearReg200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['LINEARREG - Linear Regression'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of periods to average over'),
        v.metadata({ examples: [9] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesLinearReg_200_response_meta_indicator' }),
)

export type GetTimeSeriesLinearReg200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesLinearReg200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesLinearReg200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesLinearReg200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesLinearReg_200_response_meta' }),
)

export type GetTimeSeriesLinearReg200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesLinearReg200ResponseMetaSchema
>

export const GetTimeSeriesLinearReg200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    linearreg: v.pipe(
      v.string(),
      v.description('linearreg value'),
      v.metadata({ examples: ['200.79327'] }),
    ),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesLinearReg_200_response_values_inner' }),
)

export type GetTimeSeriesLinearReg200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesLinearReg200ResponseValuesInnerSchema
>

export const GetTimeSeriesLinearReg200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesLinearReg200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesLinearReg200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesLinearReg_200_response' }),
)

export type GetTimeSeriesLinearReg200Response = v.InferOutput<
  typeof GetTimeSeriesLinearReg200ResponseSchema
>

export const GetTimeSeriesLinearRegAngle200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['LINEARREGANGLE - Linear Regression Angle'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of periods to average over'),
        v.metadata({ examples: [9] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesLinearRegAngle_200_response_meta_indicator' }),
)

export type GetTimeSeriesLinearRegAngle200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesLinearRegAngle200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesLinearRegAngle200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesLinearRegAngle200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesLinearRegAngle_200_response_meta' }),
)

export type GetTimeSeriesLinearRegAngle200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesLinearRegAngle200ResponseMetaSchema
>

export const GetTimeSeriesLinearRegAngle200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    linearregangle: v.pipe(
      v.string(),
      v.description('Linear regression angle value'),
      v.metadata({ examples: ['-8.79357'] }),
    ),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesLinearRegAngle_200_response_values_inner' }),
)

export type GetTimeSeriesLinearRegAngle200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesLinearRegAngle200ResponseValuesInnerSchema
>

export const GetTimeSeriesLinearRegAngle200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesLinearRegAngle200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesLinearRegAngle200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesLinearRegAngle_200_response' }),
)

export type GetTimeSeriesLinearRegAngle200Response = v.InferOutput<
  typeof GetTimeSeriesLinearRegAngle200ResponseSchema
>

export const GetTimeSeriesLinearRegIntercept200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['LINEARREGINTERCEPT - Linear Regression Intercept'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of periods to average over'),
        v.metadata({ examples: [9] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesLinearRegIntercept_200_response_meta_indicator' }),
)

export type GetTimeSeriesLinearRegIntercept200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesLinearRegIntercept200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesLinearRegIntercept200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(
        v.object({ indicator: GetTimeSeriesLinearRegIntercept200ResponseMetaIndicatorSchema }),
      ),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesLinearRegIntercept_200_response_meta' }),
)

export type GetTimeSeriesLinearRegIntercept200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesLinearRegIntercept200ResponseMetaSchema
>

export const GetTimeSeriesLinearRegIntercept200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    linearregintercept: v.pipe(
      v.string(),
      v.description('Linear Regression Intercept value'),
      v.metadata({ examples: ['202.03082'] }),
    ),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesLinearRegIntercept_200_response_values_inner' }),
)

export type GetTimeSeriesLinearRegIntercept200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesLinearRegIntercept200ResponseValuesInnerSchema
>

export const GetTimeSeriesLinearRegIntercept200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesLinearRegIntercept200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesLinearRegIntercept200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesLinearRegIntercept_200_response' }),
)

export type GetTimeSeriesLinearRegIntercept200Response = v.InferOutput<
  typeof GetTimeSeriesLinearRegIntercept200ResponseSchema
>

export const GetTimeSeriesLinearRegSlope200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['LINEARREGSLOPE - Linear Regression Slope'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of periods to average over'),
        v.metadata({ examples: [9] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesLinearRegSlope_200_response_meta_indicator' }),
)

export type GetTimeSeriesLinearRegSlope200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesLinearRegSlope200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesLinearRegSlope200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesLinearRegSlope200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesLinearRegSlope_200_response_meta' }),
)

export type GetTimeSeriesLinearRegSlope200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesLinearRegSlope200ResponseMetaSchema
>

export const GetTimeSeriesLinearRegSlope200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    linearregslope: v.pipe(
      v.string(),
      v.description('linearregslope value'),
      v.metadata({ examples: ['-0.15469'] }),
    ),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesLinearRegSlope_200_response_values_inner' }),
)

export type GetTimeSeriesLinearRegSlope200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesLinearRegSlope200ResponseValuesInnerSchema
>

export const GetTimeSeriesLinearRegSlope200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesLinearRegSlope200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesLinearRegSlope200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesLinearRegSlope_200_response' }),
)

export type GetTimeSeriesLinearRegSlope200Response = v.InferOutput<
  typeof GetTimeSeriesLinearRegSlope200ResponseSchema
>

export const GetTimeSeriesLn200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['LN - Natural Logarithm to the base of constant e'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesLn_200_response_meta_indicator' }),
)

export type GetTimeSeriesLn200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesLn200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesLn200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesLn200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesLn_200_response_meta' }),
)

export type GetTimeSeriesLn200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesLn200ResponseMetaSchema
>

export const GetTimeSeriesLn200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    ln: v.pipe(
      v.string(),
      v.description('Natural logarithm value'),
      v.metadata({ examples: ['5.30355'] }),
    ),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesLn_200_response_values_inner' }),
)

export type GetTimeSeriesLn200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesLn200ResponseValuesInnerSchema
>

export const GetTimeSeriesLn200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesLn200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesLn200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesLn_200_response' }),
)

export type GetTimeSeriesLn200Response = v.InferOutput<typeof GetTimeSeriesLn200ResponseSchema>

export const GetTimeSeriesLog10200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['LOG10 - Logarithm to base 10'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesLog10_200_response_meta_indicator' }),
)

export type GetTimeSeriesLog10200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesLog10200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesLog10200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesLog10200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesLog10_200_response_meta' }),
)

export type GetTimeSeriesLog10200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesLog10200ResponseMetaSchema
>

export const GetTimeSeriesLog10200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    log10: v.pipe(v.string(), v.description('Log10 value'), v.metadata({ examples: ['2.3033'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesLog10_200_response_values_inner' }),
)

export type GetTimeSeriesLog10200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesLog10200ResponseValuesInnerSchema
>

export const GetTimeSeriesLog10200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesLog10200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesLog10200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesLog10_200_response' }),
)

export type GetTimeSeriesLog10200Response = v.InferOutput<
  typeof GetTimeSeriesLog10200ResponseSchema
>

export const GetLogo200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.object({
      symbol: v.pipe(
        v.string(),
        v.description('The ticker symbol of an instrument'),
        v.metadata({ examples: ['BTC/USD'] }),
      ),
      exchange: v.optional(
        v.pipe(
          v.string(),
          v.description('The exchange where the instrument is traded (for `crypto` only)'),
          v.metadata({ examples: ['Coinbase Pro'] }),
        ),
      ),
    }),
    v.description('Meta information about the instrument'),
  ),
  v.metadata({ ref: 'GetLogo_200_response_meta' }),
)

export type GetLogo200ResponseMeta = v.InferOutput<typeof GetLogo200ResponseMetaSchema>

export const GetLogo200ResponseSchema = v.pipe(
  v.object({
    meta: GetLogo200ResponseMetaSchema,
    url: v.optional(
      v.pipe(
        v.string(),
        v.description('Link to download the logo (for stocks only)'),
        v.metadata({ examples: ['https://api.twelvedata.com/logo/apple.com'] }),
      ),
    ),
    logo_base: v.optional(
      v.pipe(
        v.string(),
        v.description('Link to download the base currency logo (for `forex` and `crypto` only)'),
        v.metadata({ examples: ['https://logo.twelvedata.com/crypto/btc.png'] }),
      ),
    ),
    logo_quote: v.optional(
      v.pipe(
        v.string(),
        v.description('Link to download the quote currency logo (for `forex` and `crypto` only)'),
        v.metadata({ examples: ['https://logo.twelvedata.com/crypto/usd.png'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetLogo_200_response' }),
)

export type GetLogo200Response = v.InferOutput<typeof GetLogo200ResponseSchema>

export const GetTimeSeriesMa200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['MA - Moving Average'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of periods to average over'),
        v.metadata({ examples: [9] }),
      ),
      ma_type: v.pipe(
        v.string(),
        v.description('The type of moving average used'),
        v.metadata({ examples: ['SMA'] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesMa_200_response_meta_indicator' }),
)

export type GetTimeSeriesMa200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesMa200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMa200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesMa200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesMa_200_response_meta' }),
)

export type GetTimeSeriesMa200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesMa200ResponseMetaSchema
>

export const GetTimeSeriesMa200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    ma: v.pipe(v.string(), v.description('MA value'), v.metadata({ examples: ['201.41205'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesMa_200_response_values_inner' }),
)

export type GetTimeSeriesMa200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesMa200ResponseValuesInnerSchema
>

export const GetTimeSeriesMa200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesMa200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesMa200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesMa_200_response' }),
)

export type GetTimeSeriesMa200Response = v.InferOutput<typeof GetTimeSeriesMa200ResponseSchema>

export const GetTimeSeriesMacd200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['MACD - Moving Average Convergence Divergence'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
      fast_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Fast period value'),
        v.metadata({ examples: [12] }),
      ),
      slow_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Slow period value'),
        v.metadata({ examples: [26] }),
      ),
      signal_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Signal period value'),
        v.metadata({ examples: [9] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesMacd_200_response_meta_indicator' }),
)

export type GetTimeSeriesMacd200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesMacd200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMacd200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesMacd200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesMacd_200_response_meta' }),
)

export type GetTimeSeriesMacd200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesMacd200ResponseMetaSchema
>

export const GetTimeSeriesMacd200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    macd: v.pipe(v.string(), v.description('MACD value'), v.metadata({ examples: ['-0.3998'] })),
    macd_signal: v.pipe(
      v.string(),
      v.description('MACD signal line value'),
      v.metadata({ examples: ['-0.25279'] }),
    ),
    macd_hist: v.pipe(
      v.string(),
      v.description('MACD histogram value'),
      v.metadata({ examples: ['-0.147'] }),
    ),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesMacd_200_response_values_inner' }),
)

export type GetTimeSeriesMacd200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesMacd200ResponseValuesInnerSchema
>

export const GetTimeSeriesMacd200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesMacd200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesMacd200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesMacd_200_response' }),
)

export type GetTimeSeriesMacd200Response = v.InferOutput<typeof GetTimeSeriesMacd200ResponseSchema>

export const GetTimeSeriesMacdSlope200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({
          examples: ['MACD_SLOPE - Moving Average Convergence Divergence Regression Slope'],
        }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
      fast_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The shorter time period for calculation'),
        v.metadata({ examples: [12] }),
      ),
      slow_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The longer time period for calculation'),
        v.metadata({ examples: [26] }),
      ),
      signal_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The time period used for generating the signal line'),
        v.metadata({ examples: [9] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The time period used for calculation in the indicator'),
        v.metadata({ examples: [9] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesMacdSlope_200_response_meta_indicator' }),
)

export type GetTimeSeriesMacdSlope200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesMacdSlope200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMacdSlope200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesMacdSlope200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesMacdSlope_200_response_meta' }),
)

export type GetTimeSeriesMacdSlope200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesMacdSlope200ResponseMetaSchema
>

export const GetTimeSeriesMacdSlope200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    macd_slope: v.pipe(
      v.string(),
      v.description('MACD slope value'),
      v.metadata({ examples: ['0.13358'] }),
    ),
    macd_signal_slope: v.pipe(
      v.string(),
      v.description('MACD signal slope value'),
      v.metadata({ examples: ['0.05345'] }),
    ),
    macd_hist_slope: v.pipe(
      v.string(),
      v.description('MACD histogram slope value'),
      v.metadata({ examples: ['0.08013'] }),
    ),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesMacdSlope_200_response_values_inner' }),
)

export type GetTimeSeriesMacdSlope200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesMacdSlope200ResponseValuesInnerSchema
>

export const GetTimeSeriesMacdSlope200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesMacdSlope200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesMacdSlope200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesMacdSlope_200_response' }),
)

export type GetTimeSeriesMacdSlope200Response = v.InferOutput<
  typeof GetTimeSeriesMacdSlope200ResponseSchema
>

export const GetTimeSeriesMacdExt200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['MACDEXT - Moving Average Convergence Divergence Extended'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
      fast_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The shorter time period for calculation'),
        v.metadata({ examples: [12] }),
      ),
      fast_ma_type: v.pipe(
        v.string(),
        v.description('The type of fast moving average used in the calculation'),
        v.metadata({ examples: ['SMA'] }),
      ),
      slow_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The longer time period for calculation'),
        v.metadata({ examples: [26] }),
      ),
      slow_ma_type: v.pipe(
        v.string(),
        v.description('The type of slow moving average used in the calculation'),
        v.metadata({ examples: ['SMA'] }),
      ),
      signal_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The time period used for generating the signal line'),
        v.metadata({ examples: [9] }),
      ),
      signal_ma_type: v.pipe(
        v.string(),
        v.description('The type of moving average used for generating the signal line'),
        v.metadata({ examples: ['SMA'] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesMacdExt_200_response_meta_indicator' }),
)

export type GetTimeSeriesMacdExt200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesMacdExt200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMacdExt200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesMacdExt200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesMacdExt_200_response_meta' }),
)

export type GetTimeSeriesMacdExt200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesMacdExt200ResponseMetaSchema
>

export const GetTimeSeriesMacdExt200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    macd: v.pipe(v.string(), v.description('MACD value'), v.metadata({ examples: ['-0.54508'] })),
    macd_signal: v.pipe(
      v.string(),
      v.description('MACD signal line value'),
      v.metadata({ examples: ['-0.25615'] }),
    ),
    macd_hist: v.pipe(
      v.string(),
      v.description('MACD histogram value'),
      v.metadata({ examples: ['-0.28894'] }),
    ),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesMacdExt_200_response_values_inner' }),
)

export type GetTimeSeriesMacdExt200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesMacdExt200ResponseValuesInnerSchema
>

export const GetTimeSeriesMacdExt200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesMacdExt200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesMacdExt200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesMacdExt_200_response' }),
)

export type GetTimeSeriesMacdExt200Response = v.InferOutput<
  typeof GetTimeSeriesMacdExt200ResponseSchema
>

export const GetTimeSeriesMama200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['MAMA - MESA Adaptive Moving Average'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
      fast_limit: v.pipe(
        v.number(),
        v.description('The limit for the fast moving average'),
        v.metadata({ examples: [0.5] }),
      ),
      slow_limit: v.pipe(
        v.number(),
        v.description('The limit for the slow moving average'),
        v.metadata({ examples: [0.05] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesMama_200_response_meta_indicator' }),
)

export type GetTimeSeriesMama200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesMama200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMama200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesMama200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesMama_200_response_meta' }),
)

export type GetTimeSeriesMama200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesMama200ResponseMetaSchema
>

export const GetTimeSeriesMama200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    mama: v.pipe(v.string(), v.description('MAMA value'), v.metadata({ examples: ['201.38887'] })),
    fama: v.pipe(v.string(), v.description('FAMA value'), v.metadata({ examples: ['202.05517'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesMama_200_response_values_inner' }),
)

export type GetTimeSeriesMama200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesMama200ResponseValuesInnerSchema
>

export const GetTimeSeriesMama200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesMama200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesMama200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesMama_200_response' }),
)

export type GetTimeSeriesMama200Response = v.InferOutput<typeof GetTimeSeriesMama200ResponseSchema>

export const GetMarketCap200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.object({
      symbol: v.pipe(
        v.string(),
        v.description('Ticker of the company'),
        v.metadata({ examples: ['AAPL'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of the company'),
        v.metadata({ examples: ['Apple Inc'] }),
      ),
      currency: v.pipe(
        v.string(),
        v.description('Currency in which instrument is traded by ISO 4217 standard'),
        v.metadata({ examples: ['USD'] }),
      ),
      exchange: v.pipe(
        v.string(),
        v.description('Exchange name where the company is listed'),
        v.metadata({ examples: ['NASDAQ'] }),
      ),
      mic_code: v.pipe(
        v.string(),
        v.description('Market Identifier Code (MIC) under ISO 10383 standard'),
        v.metadata({ examples: ['XNAS'] }),
      ),
      exchange_timezone: v.pipe(
        v.string(),
        v.description('Exchange timezone'),
        v.metadata({ examples: ['America/New_York'] }),
      ),
    }),
    v.description('Meta information about the company'),
  ),
  v.metadata({ ref: 'GetMarketCap_200_response_meta' }),
)

export type GetMarketCap200ResponseMeta = v.InferOutput<typeof GetMarketCap200ResponseMetaSchema>

export const GetMarketCap200ResponseMarketCapInnerSchema = v.pipe(
  v.object({
    date: v.pipe(
      v.string(),
      v.description('Market capitalization date'),
      v.metadata({ examples: ['2025-07-14'] }),
    ),
    value: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Market capitalization value'),
      v.metadata({ examples: [3115906555944] }),
    ),
  }),
  v.metadata({ ref: 'GetMarketCap_200_response_market_cap_inner' }),
)

export type GetMarketCap200ResponseMarketCapInner = v.InferOutput<
  typeof GetMarketCap200ResponseMarketCapInnerSchema
>

export const GetMarketCap200ResponseSchema = v.pipe(
  v.object({
    meta: GetMarketCap200ResponseMetaSchema,
    market_cap: v.pipe(
      v.array(GetMarketCap200ResponseMarketCapInnerSchema),
      v.description('Market capitalization values'),
      v.metadata({
        examples: [
          [
            { date: '2025-07-14', value: 3115906555944 },
            { date: '2025-07-11', value: 3153843487457 },
            { date: '2025-07-10', value: 3172513237217 },
          ],
        ],
      }),
    ),
  }),
  v.metadata({ ref: 'GetMarketCap_200_response' }),
)

export type GetMarketCap200Response = v.InferOutput<typeof GetMarketCap200ResponseSchema>

export const GetTimeSeriesMax200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['MAX - Highest value over period'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of periods to average over'),
        v.metadata({ examples: [9] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesMax_200_response_meta_indicator' }),
)

export type GetTimeSeriesMax200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesMax200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMax200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesMax200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesMax_200_response_meta' }),
)

export type GetTimeSeriesMax200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesMax200ResponseMetaSchema
>

export const GetTimeSeriesMax200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    max: v.pipe(v.string(), v.description('Max value'), v.metadata({ examples: ['202.05'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesMax_200_response_values_inner' }),
)

export type GetTimeSeriesMax200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesMax200ResponseValuesInnerSchema
>

export const GetTimeSeriesMax200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesMax200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesMax200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesMax_200_response' }),
)

export type GetTimeSeriesMax200Response = v.InferOutput<typeof GetTimeSeriesMax200ResponseSchema>

export const GetTimeSeriesMaxIndex200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['MAXINDEX - Index of highest value over period'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of periods to average over'),
        v.metadata({ examples: [9] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesMaxIndex_200_response_meta_indicator' }),
)

export type GetTimeSeriesMaxIndex200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesMaxIndex200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMaxIndex200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesMaxIndex200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesMaxIndex_200_response_meta' }),
)

export type GetTimeSeriesMaxIndex200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesMaxIndex200ResponseMetaSchema
>

export const GetTimeSeriesMaxIndex200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    maxidx: v.pipe(v.string(), v.description('maxidx value'), v.metadata({ examples: ['491'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesMaxIndex_200_response_values_inner' }),
)

export type GetTimeSeriesMaxIndex200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesMaxIndex200ResponseValuesInnerSchema
>

export const GetTimeSeriesMaxIndex200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesMaxIndex200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesMaxIndex200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesMaxIndex_200_response' }),
)

export type GetTimeSeriesMaxIndex200Response = v.InferOutput<
  typeof GetTimeSeriesMaxIndex200ResponseSchema
>

export const GetTimeSeriesMcGinleyDynamic200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['MCGINLEY_DYNAMIC - McGinley Dynamic'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of periods to average over'),
        v.metadata({ examples: [14] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesMcGinleyDynamic_200_response_meta_indicator' }),
)

export type GetTimeSeriesMcGinleyDynamic200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesMcGinleyDynamic200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMcGinleyDynamic200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(
        v.object({ indicator: GetTimeSeriesMcGinleyDynamic200ResponseMetaIndicatorSchema }),
      ),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesMcGinleyDynamic_200_response_meta' }),
)

export type GetTimeSeriesMcGinleyDynamic200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesMcGinleyDynamic200ResponseMetaSchema
>

export const GetTimeSeriesMcGinleyDynamic200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    mcginley_dynamic: v.pipe(
      v.string(),
      v.description('McGinley Dynamic value'),
      v.metadata({ examples: ['201.93983'] }),
    ),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesMcGinleyDynamic_200_response_values_inner' }),
)

export type GetTimeSeriesMcGinleyDynamic200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesMcGinleyDynamic200ResponseValuesInnerSchema
>

export const GetTimeSeriesMcGinleyDynamic200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesMcGinleyDynamic200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesMcGinleyDynamic200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesMcGinleyDynamic_200_response' }),
)

export type GetTimeSeriesMcGinleyDynamic200Response = v.InferOutput<
  typeof GetTimeSeriesMcGinleyDynamic200ResponseSchema
>

export const GetTimeSeriesMedPrice200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['MEDPRICE - Median Price'] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesMedPrice_200_response_meta_indicator' }),
)

export type GetTimeSeriesMedPrice200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesMedPrice200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMedPrice200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesMedPrice200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesMedPrice_200_response_meta' }),
)

export type GetTimeSeriesMedPrice200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesMedPrice200ResponseMetaSchema
>

export const GetTimeSeriesMedPrice200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    medprice: v.pipe(
      v.string(),
      v.description('Medprice value'),
      v.metadata({ examples: ['201.05399'] }),
    ),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesMedPrice_200_response_values_inner' }),
)

export type GetTimeSeriesMedPrice200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesMedPrice200ResponseValuesInnerSchema
>

export const GetTimeSeriesMedPrice200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesMedPrice200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesMedPrice200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesMedPrice_200_response' }),
)

export type GetTimeSeriesMedPrice200Response = v.InferOutput<
  typeof GetTimeSeriesMedPrice200ResponseSchema
>

export const GetTimeSeriesMfi200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['MFI - Money Flow Index'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of periods to average over'),
        v.metadata({ examples: [14] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesMfi_200_response_meta_indicator' }),
)

export type GetTimeSeriesMfi200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesMfi200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMfi200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesMfi200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesMfi_200_response_meta' }),
)

export type GetTimeSeriesMfi200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesMfi200ResponseMetaSchema
>

export const GetTimeSeriesMfi200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    mfi: v.pipe(v.string(), v.description('MFI value'), v.metadata({ examples: ['22.68525'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesMfi_200_response_values_inner' }),
)

export type GetTimeSeriesMfi200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesMfi200ResponseValuesInnerSchema
>

export const GetTimeSeriesMfi200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesMfi200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesMfi200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesMfi_200_response' }),
)

export type GetTimeSeriesMfi200Response = v.InferOutput<typeof GetTimeSeriesMfi200ResponseSchema>

export const GetTimeSeriesMidPoint200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['MIDPOINT - MidPoint over period'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of periods to average over'),
        v.metadata({ examples: [9] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesMidPoint_200_response_meta_indicator' }),
)

export type GetTimeSeriesMidPoint200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesMidPoint200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMidPoint200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesMidPoint200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesMidPoint_200_response_meta' }),
)

export type GetTimeSeriesMidPoint200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesMidPoint200ResponseMetaSchema
>

export const GetTimeSeriesMidPoint200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    midpoint: v.pipe(
      v.string(),
      v.description('Midpoint value'),
      v.metadata({ examples: ['201.4925'] }),
    ),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesMidPoint_200_response_values_inner' }),
)

export type GetTimeSeriesMidPoint200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesMidPoint200ResponseValuesInnerSchema
>

export const GetTimeSeriesMidPoint200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesMidPoint200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesMidPoint200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesMidPoint_200_response' }),
)

export type GetTimeSeriesMidPoint200Response = v.InferOutput<
  typeof GetTimeSeriesMidPoint200ResponseSchema
>

export const GetTimeSeriesMidPrice200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['MIDPRICE - Midpoint Price over period'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The time period used for calculation in the indicator'),
        v.metadata({ examples: [9] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesMidPrice_200_response_meta_indicator' }),
)

export type GetTimeSeriesMidPrice200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesMidPrice200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMidPrice200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesMidPrice200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesMidPrice_200_response_meta' }),
)

export type GetTimeSeriesMidPrice200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesMidPrice200ResponseMetaSchema
>

export const GetTimeSeriesMidPrice200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    midprice: v.pipe(
      v.string(),
      v.description('Midprice value'),
      v.metadata({ examples: ['201.535'] }),
    ),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesMidPrice_200_response_values_inner' }),
)

export type GetTimeSeriesMidPrice200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesMidPrice200ResponseValuesInnerSchema
>

export const GetTimeSeriesMidPrice200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesMidPrice200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesMidPrice200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesMidPrice_200_response' }),
)

export type GetTimeSeriesMidPrice200Response = v.InferOutput<
  typeof GetTimeSeriesMidPrice200ResponseSchema
>

export const GetTimeSeriesMin200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['MIN - Lowest value over period'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of periods to average over'),
        v.metadata({ examples: [9] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesMin_200_response_meta_indicator' }),
)

export type GetTimeSeriesMin200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesMin200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMin200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesMin200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesMin_200_response_meta' }),
)

export type GetTimeSeriesMin200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesMin200ResponseMetaSchema
>

export const GetTimeSeriesMin200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    min: v.pipe(v.string(), v.description('Min value'), v.metadata({ examples: ['200.935'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesMin_200_response_values_inner' }),
)

export type GetTimeSeriesMin200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesMin200ResponseValuesInnerSchema
>

export const GetTimeSeriesMin200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesMin200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesMin200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesMin_200_response' }),
)

export type GetTimeSeriesMin200Response = v.InferOutput<typeof GetTimeSeriesMin200ResponseSchema>

export const GetTimeSeriesMinIndex200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['MININDEX - Index of lowest value over period'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of periods to average over'),
        v.metadata({ examples: [9] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesMinIndex_200_response_meta_indicator' }),
)

export type GetTimeSeriesMinIndex200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesMinIndex200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMinIndex200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesMinIndex200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesMinIndex_200_response_meta' }),
)

export type GetTimeSeriesMinIndex200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesMinIndex200ResponseMetaSchema
>

export const GetTimeSeriesMinIndex200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    minidx: v.pipe(
      v.string(),
      v.description('Index of lowest value over period'),
      v.metadata({ examples: ['498'] }),
    ),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesMinIndex_200_response_values_inner' }),
)

export type GetTimeSeriesMinIndex200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesMinIndex200ResponseValuesInnerSchema
>

export const GetTimeSeriesMinIndex200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesMinIndex200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesMinIndex200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesMinIndex_200_response' }),
)

export type GetTimeSeriesMinIndex200Response = v.InferOutput<
  typeof GetTimeSeriesMinIndex200ResponseSchema
>

export const GetTimeSeriesMinMax200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['MINMAX - Lowest and highest values over period'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of periods to average over'),
        v.metadata({ examples: [9] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesMinMax_200_response_meta_indicator' }),
)

export type GetTimeSeriesMinMax200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesMinMax200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMinMax200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesMinMax200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesMinMax_200_response_meta' }),
)

export type GetTimeSeriesMinMax200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesMinMax200ResponseMetaSchema
>

export const GetTimeSeriesMinMax200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    min: v.pipe(v.string(), v.description('Min value'), v.metadata({ examples: ['200.935'] })),
    max: v.pipe(v.string(), v.description('Max value'), v.metadata({ examples: ['202.05'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesMinMax_200_response_values_inner' }),
)

export type GetTimeSeriesMinMax200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesMinMax200ResponseValuesInnerSchema
>

export const GetTimeSeriesMinMax200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesMinMax200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesMinMax200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesMinMax_200_response' }),
)

export type GetTimeSeriesMinMax200Response = v.InferOutput<
  typeof GetTimeSeriesMinMax200ResponseSchema
>

export const GetTimeSeriesMinMaxIndex200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({
          examples: ['MINMAXINDEX - Indexes of lowest and highest values over period'],
        }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of periods to average over'),
        v.metadata({ examples: [9] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesMinMaxIndex_200_response_meta_indicator' }),
)

export type GetTimeSeriesMinMaxIndex200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesMinMaxIndex200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMinMaxIndex200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesMinMaxIndex200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesMinMaxIndex_200_response_meta' }),
)

export type GetTimeSeriesMinMaxIndex200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesMinMaxIndex200ResponseMetaSchema
>

export const GetTimeSeriesMinMaxIndex200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    minidx: v.pipe(
      v.string(),
      v.description('Index of the lowest value over the specified period'),
      v.metadata({ examples: ['498'] }),
    ),
    maxidx: v.pipe(
      v.string(),
      v.description('Index of the highest value over the specified period'),
      v.metadata({ examples: ['491'] }),
    ),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesMinMaxIndex_200_response_values_inner' }),
)

export type GetTimeSeriesMinMaxIndex200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesMinMaxIndex200ResponseValuesInnerSchema
>

export const GetTimeSeriesMinMaxIndex200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesMinMaxIndex200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesMinMaxIndex200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesMinMaxIndex_200_response' }),
)

export type GetTimeSeriesMinMaxIndex200Response = v.InferOutput<
  typeof GetTimeSeriesMinMaxIndex200ResponseSchema
>

export const GetTimeSeriesMinusDI200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['MINUS_DI - Minus Directional Indicator'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of periods to average over'),
        v.metadata({ examples: [9] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesMinusDI_200_response_meta_indicator' }),
)

export type GetTimeSeriesMinusDI200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesMinusDI200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMinusDI200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesMinusDI200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesMinusDI_200_response_meta' }),
)

export type GetTimeSeriesMinusDI200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesMinusDI200ResponseMetaSchema
>

export const GetTimeSeriesMinusDI200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    minus_di: v.pipe(
      v.string(),
      v.description('Minus_di value'),
      v.metadata({ examples: ['46.60579'] }),
    ),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesMinusDI_200_response_values_inner' }),
)

export type GetTimeSeriesMinusDI200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesMinusDI200ResponseValuesInnerSchema
>

export const GetTimeSeriesMinusDI200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesMinusDI200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesMinusDI200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesMinusDI_200_response' }),
)

export type GetTimeSeriesMinusDI200Response = v.InferOutput<
  typeof GetTimeSeriesMinusDI200ResponseSchema
>

export const GetTimeSeriesMinusDM200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['MINUS_DM - Minus Directional Movement'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The time period used for calculation in the indicator'),
        v.metadata({ examples: [9] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesMinusDM_200_response_meta_indicator' }),
)

export type GetTimeSeriesMinusDM200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesMinusDM200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMinusDM200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesMinusDM200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesMinusDM_200_response_meta' }),
)

export type GetTimeSeriesMinusDM200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesMinusDM200ResponseMetaSchema
>

export const GetTimeSeriesMinusDM200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    minus_dm: v.pipe(
      v.string(),
      v.description('Minus Directional Movement value'),
      v.metadata({ examples: ['0.96291'] }),
    ),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesMinusDM_200_response_values_inner' }),
)

export type GetTimeSeriesMinusDM200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesMinusDM200ResponseValuesInnerSchema
>

export const GetTimeSeriesMinusDM200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesMinusDM200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesMinusDM200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesMinusDM_200_response' }),
)

export type GetTimeSeriesMinusDM200Response = v.InferOutput<
  typeof GetTimeSeriesMinusDM200ResponseSchema
>

export const GetTimeSeriesMom200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['MOM - Momentum'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The time period used for calculation in the indicator'),
        v.metadata({ examples: [9] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesMom_200_response_meta_indicator' }),
)

export type GetTimeSeriesMom200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesMom200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMom200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesMom200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesMom_200_response_meta' }),
)

export type GetTimeSeriesMom200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesMom200ResponseMetaSchema
>

export const GetTimeSeriesMom200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    mom: v.pipe(v.string(), v.description('Mom value'), v.metadata({ examples: ['-1.14'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesMom_200_response_values_inner' }),
)

export type GetTimeSeriesMom200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesMom200ResponseValuesInnerSchema
>

export const GetTimeSeriesMom200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesMom200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesMom200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesMom_200_response' }),
)

export type GetTimeSeriesMom200Response = v.InferOutput<typeof GetTimeSeriesMom200ResponseSchema>

export const GetMoneyMarketFundsList200ResponseSchema = v.pipe(
  v.object({
    data: v.pipe(
      v.array(MoneyMarketFundsListResponseListItemSchema),
      v.description('List of money market funds'),
    ),
    count: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Total number of matching funds'),
      v.metadata({ examples: [168] }),
    ),
    page: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Current page number'),
      v.metadata({ examples: [1] }),
    ),
    page_size: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Number of records per page'),
      v.metadata({ examples: [100] }),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetMoneyMarketFundsList_200_response' }),
)

export type GetMoneyMarketFundsList200Response = v.InferOutput<
  typeof GetMoneyMarketFundsList200ResponseSchema
>

export const GetMoneyMarketFundsWorld200ResponseSchema = v.pipe(
  v.object({
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
    money_market_fund: MoneyMarketFundsWorldResponseItemSchema,
  }),
  v.metadata({ ref: 'GetMoneyMarketFundsWorld_200_response' }),
)

export type GetMoneyMarketFundsWorld200Response = v.InferOutput<
  typeof GetMoneyMarketFundsWorld200ResponseSchema
>

export const GetTimeSeriesMult200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['MULT - Arithmetic Multiply'] }),
      ),
      series_type_1: v.pipe(
        v.string(),
        v.description('Specifies the first price data type'),
        v.metadata({ examples: ['open'] }),
      ),
      series_type_2: v.pipe(
        v.string(),
        v.description('Specifies the second price data type'),
        v.metadata({ examples: ['close'] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesMult_200_response_meta_indicator' }),
)

export type GetTimeSeriesMult200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesMult200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMult200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesMult200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesMult_200_response_meta' }),
)

export type GetTimeSeriesMult200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesMult200ResponseMetaSchema
>

export const GetTimeSeriesMult200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    mult: v.pipe(
      v.string(),
      v.description('Mult value'),
      v.metadata({ examples: ['40422.66609'] }),
    ),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesMult_200_response_values_inner' }),
)

export type GetTimeSeriesMult200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesMult200ResponseValuesInnerSchema
>

export const GetTimeSeriesMult200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesMult200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesMult200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesMult_200_response' }),
)

export type GetTimeSeriesMult200Response = v.InferOutput<typeof GetTimeSeriesMult200ResponseSchema>

export const GetMutualFundsFamily200ResponseSchema = v.pipe(
  v.object({
    result: v.pipe(
      v.record(v.string(), v.array(v.string())),
      v.description('List of fund families by country'),
      v.metadata({
        examples: [
          {
            India: ['Aberdeen Standard Fund Managers Limited', 'Aditya Birla Sun Life AMC Ltd'],
            'United States': [
              'Aegon Asset Management UK PLC',
              'Ampega Investment GmbH',
              'Aviva SpA',
            ],
          },
        ],
      }),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetMutualFundsFamily_200_response' }),
)

export type GetMutualFundsFamily200Response = v.InferOutput<
  typeof GetMutualFundsFamily200ResponseSchema
>

export const GetMutualFundsList200ResponseResultSchema = v.pipe(
  v.pipe(
    v.object({
      count: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Total number of matching funds'),
        v.metadata({ examples: [1000] }),
      ),
      list: v.pipe(
        v.array(MutualFundsListResponseListItemSchema),
        v.description('List of mutual funds'),
      ),
    }),
    v.description('Response result'),
  ),
  v.metadata({ ref: 'GetMutualFundsList_200_response_result' }),
)

export type GetMutualFundsList200ResponseResult = v.InferOutput<
  typeof GetMutualFundsList200ResponseResultSchema
>

export const GetMutualFundsList200ResponseSchema = v.pipe(
  v.object({
    result: v.optional(GetMutualFundsList200ResponseResultSchema),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetMutualFundsList_200_response' }),
)

export type GetMutualFundsList200Response = v.InferOutput<
  typeof GetMutualFundsList200ResponseSchema
>

export const GetMutualFundsType200ResponseSchema = v.pipe(
  v.object({
    result: v.pipe(
      v.record(v.string(), v.array(v.string())),
      v.description('List of fund types by country'),
      v.metadata({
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
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetMutualFundsType_200_response' }),
)

export type GetMutualFundsType200Response = v.InferOutput<
  typeof GetMutualFundsType200ResponseSchema
>

export const GetMutualFundsWorld200ResponseMutualFundSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        symbol: v.pipe(
          v.string(),
          v.description('All available fund types segmented by country'),
          v.metadata({ examples: ['0P0001LCQ3'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Fund name'),
          v.metadata({ examples: ['JNL Small Cap Index Fund (I)'] }),
        ),
        fund_family: v.pipe(
          v.string(),
          v.description('Investment company that manages the fund'),
          v.metadata({ examples: ['Jackson National'] }),
        ),
        fund_type: v.pipe(
          v.string(),
          v.description('Type of the fund'),
          v.metadata({ examples: ['Small Blend'] }),
        ),
        currency: v.pipe(
          v.string(),
          v.description('Currency of fund price'),
          v.metadata({ examples: ['USD'] }),
        ),
        share_class_inception_date: v.pipe(
          v.string(),
          v.description(
            'The date from which the fund started operations and the returns are calculated',
          ),
          v.metadata({ examples: ['2021-04-26'] }),
        ),
        ytd_return: v.pipe(
          v.number(),
          v.description(
            'Percentage of profit of the fund since the first trading day of the current calendar year',
          ),
          v.metadata({ examples: [-0.02986] }),
        ),
        expense_ratio_net: v.pipe(
          v.number(),
          v.description(
            "Percentage of mutual fund assets steered toward a fund's operating expenses and fund management fees",
          ),
          v.metadata({ examples: [0.001] }),
        ),
        yield: v.pipe(
          v.number(),
          v.description(
            "Income returned to its investors through interest and dividends generated by the fund's investments",
          ),
          v.metadata({ examples: [0] }),
        ),
        nav: v.pipe(
          v.number(),
          v.description('Net Asset Value: fund value minus liabilities'),
          v.metadata({ examples: [10.09] }),
        ),
        min_investment: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Investment minimum'),
          v.metadata({ examples: [0] }),
        ),
        turnover_rate: v.pipe(
          v.number(),
          v.description(
            'Percentage rate at which mutual fund replaces its holdings on investment every year',
          ),
          v.metadata({ examples: [0.32] }),
        ),
        net_assets: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Total assets of a fund minus its total liabilities'),
          v.metadata({ examples: [2400762112] }),
        ),
        overview: v.pipe(
          v.string(),
          v.description('Description of the fund'),
          v.metadata({
            examples: ['The fund invests, normally, at least 80% of its assets in the stocks...'],
          }),
        ),
        people: v.pipe(
          v.array(GetMutualFundsWorld200ResponseMutualFundSummaryPeopleInnerSchema),
          v.description('Information about the fund’s managers'),
        ),
      }),
    ),
    v.description('A brief summary of a mutual fund'),
  ),
  v.metadata({ ref: 'GetMutualFundsWorld_200_response_mutual_fund_summary' }),
)

export type GetMutualFundsWorld200ResponseMutualFundSummary = v.InferOutput<
  typeof GetMutualFundsWorld200ResponseMutualFundSummarySchema
>

export const GetMutualFundsWorld200ResponseMutualFundPerformanceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        trailing_returns: v.pipe(
          v.array(GetMutualFundsWorld200ResponseMutualFundPerformanceTrailingReturnsInnerSchema),
          v.description('Trailing returns of the fund'),
        ),
        annual_total_returns: v.pipe(
          v.array(GetMutualFundsWorld200ResponseMutualFundPerformanceAnnualTotalReturnsInnerSchema),
          v.description('Annual total returns of the fund'),
        ),
        quarterly_total_returns: v.pipe(
          v.array(
            GetMutualFundsWorld200ResponseMutualFundPerformanceQuarterlyTotalReturnsInnerSchema,
          ),
          v.description('Quarterly total returns of the fund'),
        ),
        load_adjusted_return: v.pipe(
          v.array(GetMutualFundsWorld200ResponseMutualFundPerformanceLoadAdjustedReturnInnerSchema),
          v.description('Load adjusted return of the fund'),
        ),
      }),
    ),
    v.description('Detailed performance of a mutual fund'),
  ),
  v.metadata({ ref: 'GetMutualFundsWorld_200_response_mutual_fund_performance' }),
)

export type GetMutualFundsWorld200ResponseMutualFundPerformance = v.InferOutput<
  typeof GetMutualFundsWorld200ResponseMutualFundPerformanceSchema
>

export const GetMutualFundsWorld200ResponseMutualFundRiskSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        volatility_measures: v.pipe(
          v.array(GetMutualFundsWorld200ResponseMutualFundRiskVolatilityMeasuresInnerSchema),
          v.description('Volatility statistics of the fund'),
        ),
        valuation_metrics: GetMutualFundsWorld200ResponseMutualFundRiskValuationMetricsSchema,
      }),
    ),
    v.description('Risk metrics of a mutual fund'),
  ),
  v.metadata({ ref: 'GetMutualFundsWorld_200_response_mutual_fund_risk' }),
)

export type GetMutualFundsWorld200ResponseMutualFundRisk = v.InferOutput<
  typeof GetMutualFundsWorld200ResponseMutualFundRiskSchema
>

export const GetMutualFundsWorld200ResponseMutualFundRatingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        performance_rating: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Performance rating from 0 to 5'),
          v.metadata({ examples: [2] }),
        ),
        risk_rating: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Risk rating from 0 to 5'),
          v.metadata({ examples: [4] }),
        ),
        return_rating: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Return rating from 0 to 5'),
          v.metadata({ examples: [0] }),
        ),
      }),
    ),
    v.description('Ratings of a mutual fund'),
  ),
  v.metadata({ ref: 'GetMutualFundsWorld_200_response_mutual_fund_ratings' }),
)

export type GetMutualFundsWorld200ResponseMutualFundRatings = v.InferOutput<
  typeof GetMutualFundsWorld200ResponseMutualFundRatingsSchema
>

export const GetMutualFundsWorld200ResponseMutualFundCompositionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        major_market_sectors: v.pipe(
          v.array(GetMutualFundsWorld200ResponseMutualFundCompositionMajorMarketSectorsInnerSchema),
          v.description(
            'Breakdown of the fund’s portfolio by major industry sectors and their respective weights',
          ),
        ),
        asset_allocation: GetMutualFundsWorld200ResponseMutualFundCompositionAssetAllocationSchema,
        top_holdings: v.pipe(
          v.array(GetMutualFundsWorld200ResponseMutualFundCompositionTopHoldingsInnerSchema),
          v.description(
            'Top holdings of the fund with their respective weights in the overall portfolio composition',
          ),
        ),
        bond_breakdown: GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownSchema,
      }),
    ),
    v.description('Composition of a mutual fund'),
  ),
  v.metadata({ ref: 'GetMutualFundsWorld_200_response_mutual_fund_composition' }),
)

export type GetMutualFundsWorld200ResponseMutualFundComposition = v.InferOutput<
  typeof GetMutualFundsWorld200ResponseMutualFundCompositionSchema
>

export const GetMutualFundsWorld200ResponseMutualFundPurchaseInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        expenses: GetMutualFundsWorld200ResponseMutualFundPurchaseInfoExpensesSchema,
        minimums: GetMutualFundsWorld200ResponseMutualFundPurchaseInfoMinimumsSchema,
        pricing: GetMutualFundsWorld200ResponseMutualFundPurchaseInfoPricingSchema,
        brokerages: v.pipe(
          v.array(v.string()),
          v.description('List of brokerages where mutual fund can be purchased'),
          v.metadata({ examples: [[]] }),
        ),
      }),
    ),
    v.description('Purchase information of a mutual fund'),
  ),
  v.metadata({ ref: 'GetMutualFundsWorld_200_response_mutual_fund_purchase_info' }),
)

export type GetMutualFundsWorld200ResponseMutualFundPurchaseInfo = v.InferOutput<
  typeof GetMutualFundsWorld200ResponseMutualFundPurchaseInfoSchema
>

export const GetMutualFundsWorld200ResponseMutualFundSustainabilitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        score: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Sustainability score: asset-weighted average of normalized company-level ESG Scores for the covered holdings in the portfolio from `0` to `100`',
          ),
          v.metadata({ examples: [22] }),
        ),
        corporate_esg_pillars:
          GetMutualFundsWorld200ResponseMutualFundSustainabilityCorporateEsgPillarsSchema,
        sustainable_investment: v.pipe(
          v.boolean(),
          v.description(
            'Indication that the fund discloses in their prospectus that they employ socially responsible or ESG principles in their investment selection processes',
          ),
          v.metadata({ examples: [false] }),
        ),
        corporate_aum: v.pipe(
          v.number(),
          v.description('Percentage of AUM used to calculate sustainability score'),
          v.metadata({ examples: [0.99486] }),
        ),
      }),
    ),
    v.description('Sustainability information of a mutual fund'),
  ),
  v.metadata({ ref: 'GetMutualFundsWorld_200_response_mutual_fund_sustainability' }),
)

export type GetMutualFundsWorld200ResponseMutualFundSustainability = v.InferOutput<
  typeof GetMutualFundsWorld200ResponseMutualFundSustainabilitySchema
>

export const GetMutualFundsWorld200ResponseMutualFundSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        summary: GetMutualFundsWorld200ResponseMutualFundSummarySchema,
        performance: GetMutualFundsWorld200ResponseMutualFundPerformanceSchema,
        risk: GetMutualFundsWorld200ResponseMutualFundRiskSchema,
        ratings: GetMutualFundsWorld200ResponseMutualFundRatingsSchema,
        composition: GetMutualFundsWorld200ResponseMutualFundCompositionSchema,
        purchase_info: GetMutualFundsWorld200ResponseMutualFundPurchaseInfoSchema,
        sustainability: GetMutualFundsWorld200ResponseMutualFundSustainabilitySchema,
      }),
    ),
    v.description('Mutual fund information'),
  ),
  v.metadata({ ref: 'GetMutualFundsWorld_200_response_mutual_fund' }),
)

export type GetMutualFundsWorld200ResponseMutualFund = v.InferOutput<
  typeof GetMutualFundsWorld200ResponseMutualFundSchema
>

export const GetMutualFundsWorld200ResponseSchema = v.pipe(
  v.object({
    mutual_fund: GetMutualFundsWorld200ResponseMutualFundSchema,
    status: v.pipe(
      v.string(),
      v.description('Status of the response'),
      v.metadata({ examples: ['ok'] }),
    ),
  }),
  v.metadata({ ref: 'GetMutualFundsWorld_200_response' }),
)

export type GetMutualFundsWorld200Response = v.InferOutput<
  typeof GetMutualFundsWorld200ResponseSchema
>

export const GetMutualFundsWorldComposition200ResponseMutualFundSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ composition: ResponseMutualFundWorldCompositionSchema })),
    v.description('Mutual fund information'),
  ),
  v.metadata({ ref: 'GetMutualFundsWorldComposition_200_response_mutual_fund' }),
)

export type GetMutualFundsWorldComposition200ResponseMutualFund = v.InferOutput<
  typeof GetMutualFundsWorldComposition200ResponseMutualFundSchema
>

export const GetMutualFundsWorldComposition200ResponseSchema = v.pipe(
  v.object({
    mutual_fund: GetMutualFundsWorldComposition200ResponseMutualFundSchema,
    status: v.pipe(
      v.string(),
      v.description('Status of the response'),
      v.metadata({ examples: ['ok'] }),
    ),
  }),
  v.metadata({ ref: 'GetMutualFundsWorldComposition_200_response' }),
)

export type GetMutualFundsWorldComposition200Response = v.InferOutput<
  typeof GetMutualFundsWorldComposition200ResponseSchema
>

export const GetMutualFundsWorldPerformance200ResponseMutualFundSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ performance: ResponseMutualFundWorldPerformanceSchema })),
    v.description('Mutual fund information'),
  ),
  v.metadata({ ref: 'GetMutualFundsWorldPerformance_200_response_mutual_fund' }),
)

export type GetMutualFundsWorldPerformance200ResponseMutualFund = v.InferOutput<
  typeof GetMutualFundsWorldPerformance200ResponseMutualFundSchema
>

export const GetMutualFundsWorldPerformance200ResponseSchema = v.pipe(
  v.object({
    mutual_fund: GetMutualFundsWorldPerformance200ResponseMutualFundSchema,
    status: v.pipe(
      v.string(),
      v.description('Status of the response'),
      v.metadata({ examples: ['ok'] }),
    ),
  }),
  v.metadata({ ref: 'GetMutualFundsWorldPerformance_200_response' }),
)

export type GetMutualFundsWorldPerformance200Response = v.InferOutput<
  typeof GetMutualFundsWorldPerformance200ResponseSchema
>

export const GetMutualFundsWorldPurchaseInfo200ResponseMutualFundSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ purchase_info: ResponseMutualFundWorldPurchaseInfoSchema })),
    v.description('Mutual fund information'),
  ),
  v.metadata({ ref: 'GetMutualFundsWorldPurchaseInfo_200_response_mutual_fund' }),
)

export type GetMutualFundsWorldPurchaseInfo200ResponseMutualFund = v.InferOutput<
  typeof GetMutualFundsWorldPurchaseInfo200ResponseMutualFundSchema
>

export const GetMutualFundsWorldPurchaseInfo200ResponseSchema = v.pipe(
  v.object({
    mutual_fund: GetMutualFundsWorldPurchaseInfo200ResponseMutualFundSchema,
    status: v.pipe(
      v.string(),
      v.description('Status of the response'),
      v.metadata({ examples: ['ok'] }),
    ),
  }),
  v.metadata({ ref: 'GetMutualFundsWorldPurchaseInfo_200_response' }),
)

export type GetMutualFundsWorldPurchaseInfo200Response = v.InferOutput<
  typeof GetMutualFundsWorldPurchaseInfo200ResponseSchema
>

export const GetMutualFundsWorldRatings200ResponseMutualFundSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ ratings: ResponseMutualFundWorldRatingsSchema })),
    v.description('Mutual fund information'),
  ),
  v.metadata({ ref: 'GetMutualFundsWorldRatings_200_response_mutual_fund' }),
)

export type GetMutualFundsWorldRatings200ResponseMutualFund = v.InferOutput<
  typeof GetMutualFundsWorldRatings200ResponseMutualFundSchema
>

export const GetMutualFundsWorldRatings200ResponseSchema = v.pipe(
  v.object({
    mutual_fund: GetMutualFundsWorldRatings200ResponseMutualFundSchema,
    status: v.pipe(
      v.string(),
      v.description('Status of the response'),
      v.metadata({ examples: ['ok'] }),
    ),
  }),
  v.metadata({ ref: 'GetMutualFundsWorldRatings_200_response' }),
)

export type GetMutualFundsWorldRatings200Response = v.InferOutput<
  typeof GetMutualFundsWorldRatings200ResponseSchema
>

export const GetMutualFundsWorldRisk200ResponseMutualFundSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ risk: ResponseMutualFundWorldRiskSchema })),
    v.description('Mutual fund information'),
  ),
  v.metadata({ ref: 'GetMutualFundsWorldRisk_200_response_mutual_fund' }),
)

export type GetMutualFundsWorldRisk200ResponseMutualFund = v.InferOutput<
  typeof GetMutualFundsWorldRisk200ResponseMutualFundSchema
>

export const GetMutualFundsWorldRisk200ResponseSchema = v.pipe(
  v.object({
    mutual_fund: GetMutualFundsWorldRisk200ResponseMutualFundSchema,
    status: v.pipe(
      v.string(),
      v.description('Status of the response'),
      v.metadata({ examples: ['ok'] }),
    ),
  }),
  v.metadata({ ref: 'GetMutualFundsWorldRisk_200_response' }),
)

export type GetMutualFundsWorldRisk200Response = v.InferOutput<
  typeof GetMutualFundsWorldRisk200ResponseSchema
>

export const GetMutualFundsWorldSummary200ResponseMutualFundSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ summary: ResponseMutualFundWorldSummarySchema })),
    v.description('Mutual fund information'),
  ),
  v.metadata({ ref: 'GetMutualFundsWorldSummary_200_response_mutual_fund' }),
)

export type GetMutualFundsWorldSummary200ResponseMutualFund = v.InferOutput<
  typeof GetMutualFundsWorldSummary200ResponseMutualFundSchema
>

export const GetMutualFundsWorldSummary200ResponseSchema = v.pipe(
  v.object({
    mutual_fund: GetMutualFundsWorldSummary200ResponseMutualFundSchema,
    status: v.pipe(
      v.string(),
      v.description('Status of the response'),
      v.metadata({ examples: ['ok'] }),
    ),
  }),
  v.metadata({ ref: 'GetMutualFundsWorldSummary_200_response' }),
)

export type GetMutualFundsWorldSummary200Response = v.InferOutput<
  typeof GetMutualFundsWorldSummary200ResponseSchema
>

export const GetMutualFundsWorldSustainability200ResponseMutualFundSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ sustainability: ResponseMutualFundWorldSustainabilitySchema })),
    v.description('Mutual fund information'),
  ),
  v.metadata({ ref: 'GetMutualFundsWorldSustainability_200_response_mutual_fund' }),
)

export type GetMutualFundsWorldSustainability200ResponseMutualFund = v.InferOutput<
  typeof GetMutualFundsWorldSustainability200ResponseMutualFundSchema
>

export const GetMutualFundsWorldSustainability200ResponseSchema = v.pipe(
  v.object({
    mutual_fund: GetMutualFundsWorldSustainability200ResponseMutualFundSchema,
    status: v.pipe(
      v.string(),
      v.description('Status of the response'),
      v.metadata({ examples: ['ok'] }),
    ),
  }),
  v.metadata({ ref: 'GetMutualFundsWorldSustainability_200_response' }),
)

export type GetMutualFundsWorldSustainability200Response = v.InferOutput<
  typeof GetMutualFundsWorldSustainability200ResponseSchema
>

export const GetTimeSeriesNatr200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['NATR - Normalized Average True Range'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The time period used for calculation in the indicator'),
        v.metadata({ examples: [14] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesNatr_200_response_meta_indicator' }),
)

export type GetTimeSeriesNatr200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesNatr200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesNatr200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesNatr200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesNatr_200_response_meta' }),
)

export type GetTimeSeriesNatr200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesNatr200ResponseMetaSchema
>

export const GetTimeSeriesNatr200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    natr: v.pipe(v.string(), v.description('natr value'), v.metadata({ examples: ['0.09862'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesNatr_200_response_values_inner' }),
)

export type GetTimeSeriesNatr200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesNatr200ResponseValuesInnerSchema
>

export const GetTimeSeriesNatr200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesNatr200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesNatr200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesNatr_200_response' }),
)

export type GetTimeSeriesNatr200Response = v.InferOutput<typeof GetTimeSeriesNatr200ResponseSchema>

export const GetTimeSeriesObv200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['OBV - On Balance Volume'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesObv_200_response_meta_indicator' }),
)

export type GetTimeSeriesObv200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesObv200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesObv200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesObv200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesObv_200_response_meta' }),
)

export type GetTimeSeriesObv200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesObv200ResponseMetaSchema
>

export const GetTimeSeriesObv200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    obv: v.pipe(v.string(), v.description('obv value'), v.metadata({ examples: ['540374.0'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesObv_200_response_values_inner' }),
)

export type GetTimeSeriesObv200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesObv200ResponseValuesInnerSchema
>

export const GetTimeSeriesObv200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesObv200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesObv200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesObv_200_response' }),
)

export type GetTimeSeriesObv200Response = v.InferOutput<typeof GetTimeSeriesObv200ResponseSchema>

export const GetTimeSeriesPercentB200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['PERCENT_B - %B Indicator'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The time period used for calculation in the indicator'),
        v.metadata({ examples: [20] }),
      ),
      sd: v.pipe(
        v.number(),
        v.description('The standard deviation applied in the calculation'),
        v.metadata({ examples: [2] }),
      ),
      ma_type: v.pipe(
        v.string(),
        v.description('The type of moving average used'),
        v.metadata({ examples: ['SMA'] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesPercent_B_200_response_meta_indicator' }),
)

export type GetTimeSeriesPercentB200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesPercentB200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesPercentB200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesPercentB200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesPercent_B_200_response_meta' }),
)

export type GetTimeSeriesPercentB200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesPercentB200ResponseMetaSchema
>

export const GetTimeSeriesPercentB200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    percent_b: v.pipe(
      v.string(),
      v.description('Percent_b value'),
      v.metadata({ examples: ['0.11981'] }),
    ),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesPercent_B_200_response_values_inner' }),
)

export type GetTimeSeriesPercentB200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesPercentB200ResponseValuesInnerSchema
>

export const GetTimeSeriesPercentB200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesPercentB200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesPercentB200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesPercent_B_200_response' }),
)

export type GetTimeSeriesPercentB200Response = v.InferOutput<
  typeof GetTimeSeriesPercentB200ResponseSchema
>

export const GetTimeSeriesPivotPointsHL200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['PIVOT_POINTS_HL - Pivot Points (High/Low)'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The time period used for calculation in the indicator'),
        v.metadata({ examples: [10] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesPivotPointsHL_200_response_meta_indicator' }),
)

export type GetTimeSeriesPivotPointsHL200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesPivotPointsHL200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesPivotPointsHL200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesPivotPointsHL200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesPivotPointsHL_200_response_meta' }),
)

export type GetTimeSeriesPivotPointsHL200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesPivotPointsHL200ResponseMetaSchema
>

export const GetTimeSeriesPivotPointsHL200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    pivot_point_h: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('`1` if it is a high pivot point, otherwise `0`'),
      v.metadata({ examples: [1] }),
    ),
    pivot_point_l: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('`1` if it is a low pivot point, otherwise `0`'),
      v.metadata({ examples: [0] }),
    ),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesPivotPointsHL_200_response_values_inner' }),
)

export type GetTimeSeriesPivotPointsHL200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesPivotPointsHL200ResponseValuesInnerSchema
>

export const GetTimeSeriesPivotPointsHL200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesPivotPointsHL200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesPivotPointsHL200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesPivotPointsHL_200_response' }),
)

export type GetTimeSeriesPivotPointsHL200Response = v.InferOutput<
  typeof GetTimeSeriesPivotPointsHL200ResponseSchema
>

export const GetTimeSeriesPlusDI200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['PLUS_DI - Plus Directional Indicator'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The time period used for calculation in the indicator'),
        v.metadata({ examples: [9] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesPlusDI_200_response_meta_indicator' }),
)

export type GetTimeSeriesPlusDI200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesPlusDI200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesPlusDI200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesPlusDI200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesPlusDI_200_response_meta' }),
)

export type GetTimeSeriesPlusDI200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesPlusDI200ResponseMetaSchema
>

export const GetTimeSeriesPlusDI200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    plus_di: v.pipe(
      v.string(),
      v.description('plus_di value'),
      v.metadata({ examples: ['7.69578'] }),
    ),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesPlusDI_200_response_values_inner' }),
)

export type GetTimeSeriesPlusDI200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesPlusDI200ResponseValuesInnerSchema
>

export const GetTimeSeriesPlusDI200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesPlusDI200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesPlusDI200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesPlusDI_200_response' }),
)

export type GetTimeSeriesPlusDI200Response = v.InferOutput<
  typeof GetTimeSeriesPlusDI200ResponseSchema
>

export const GetTimeSeriesPlusDM200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['PLUS_DM - Plus Directional Movement'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of periods to average over'),
        v.metadata({ examples: [9] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesPlusDM_200_response_meta_indicator' }),
)

export type GetTimeSeriesPlusDM200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesPlusDM200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesPlusDM200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesPlusDM200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesPlusDM_200_response_meta' }),
)

export type GetTimeSeriesPlusDM200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesPlusDM200ResponseMetaSchema
>

export const GetTimeSeriesPlusDM200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    plus_dm: v.pipe(
      v.string(),
      v.description('plus_dm value'),
      v.metadata({ examples: ['0.159'] }),
    ),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesPlusDM_200_response_values_inner' }),
)

export type GetTimeSeriesPlusDM200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesPlusDM200ResponseValuesInnerSchema
>

export const GetTimeSeriesPlusDM200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesPlusDM200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesPlusDM200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesPlusDM_200_response' }),
)

export type GetTimeSeriesPlusDM200Response = v.InferOutput<
  typeof GetTimeSeriesPlusDM200ResponseSchema
>

export const GetTimeSeriesPpo200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['PPO - Percentage Price Oscillator'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
      fast_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The shorter time period for calculation'),
        v.metadata({ examples: [12] }),
      ),
      slow_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The longer time period for calculation'),
        v.metadata({ examples: [26] }),
      ),
      ma_type: v.pipe(
        v.string(),
        v.description('The type of moving average used'),
        v.metadata({ examples: ['SMA'] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesPpo_200_response_meta_indicator' }),
)

export type GetTimeSeriesPpo200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesPpo200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesPpo200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesPpo200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesPpo_200_response_meta' }),
)

export type GetTimeSeriesPpo200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesPpo200ResponseMetaSchema
>

export const GetTimeSeriesPpo200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    ppo: v.pipe(v.string(), v.description('PPO value'), v.metadata({ examples: ['-0.2696'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesPpo_200_response_values_inner' }),
)

export type GetTimeSeriesPpo200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesPpo200ResponseValuesInnerSchema
>

export const GetTimeSeriesPpo200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesPpo200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesPpo200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesPpo_200_response' }),
)

export type GetTimeSeriesPpo200Response = v.InferOutput<typeof GetTimeSeriesPpo200ResponseSchema>

export const PressReleasesListParameters200ResponseSchema = v.pipe(
  v.object({
    press_releases: v.pipe(v.array(PressReleaseSchema), v.description('List of press releases')),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
    pagination: PressReleasePaginationSchema,
  }),
  v.metadata({ ref: 'PressReleasesListParameters_200_response' }),
)

export type PressReleasesListParameters200Response = v.InferOutput<
  typeof PressReleasesListParameters200ResponseSchema
>

export const GetPrice200ResponseSchema = v.pipe(
  v.object({
    price: v.pipe(
      v.string(),
      v.description('Real-time or the latest available price'),
      v.metadata({ examples: ['200.99001'] }),
    ),
  }),
  v.metadata({ ref: 'GetPrice_200_response' }),
)

export type GetPrice200Response = v.InferOutput<typeof GetPrice200ResponseSchema>

export const GetPriceTarget200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.object({
      symbol: v.pipe(
        v.string(),
        v.description('Symbol ticker of the instrument'),
        v.metadata({ examples: ['AAPL'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of the instrument'),
        v.metadata({ examples: ['Apple Inc'] }),
      ),
      currency: v.pipe(
        v.string(),
        v.description('Currency in which the instrument is traded'),
        v.metadata({ examples: ['USD'] }),
      ),
      exchange_timezone: v.pipe(
        v.string(),
        v.description('Timezone of the exchange'),
        v.metadata({ examples: ['America/New_York'] }),
      ),
      exchange: v.pipe(
        v.string(),
        v.description('Exchange where the instrument is traded'),
        v.metadata({ examples: ['NASDAQ'] }),
      ),
      mic_code: v.pipe(
        v.string(),
        v.description('Market identifier code (MIC) under ISO 10383 standard'),
        v.metadata({ examples: ['XNGS'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('Type of the instrument'),
        v.metadata({ examples: ['Common Stock'] }),
      ),
    }),
    v.description('Meta information about the security'),
  ),
  v.metadata({ ref: 'GetPriceTarget_200_response_meta' }),
)

export type GetPriceTarget200ResponseMeta = v.InferOutput<
  typeof GetPriceTarget200ResponseMetaSchema
>

export const GetPriceTarget200ResponsePriceTargetSchema = v.pipe(
  v.pipe(
    v.object({
      high: v.optional(
        v.pipe(
          v.number(),
          v.description('Highest price target given by an analyst'),
          v.metadata({ examples: [220] }),
        ),
      ),
      median: v.optional(
        v.pipe(
          v.number(),
          v.description('Median price target given across analysts'),
          v.metadata({ examples: [185] }),
        ),
      ),
      low: v.optional(
        v.pipe(
          v.number(),
          v.description('Lowest price target given by an analyst'),
          v.metadata({ examples: [136] }),
        ),
      ),
      average: v.optional(
        v.pipe(
          v.number(),
          v.description('Average price target given across analysts'),
          v.metadata({ examples: [184.01] }),
        ),
      ),
      current: v.optional(
        v.pipe(
          v.number(),
          v.description('Current price from of a security'),
          v.metadata({ examples: [169.5672] }),
        ),
      ),
      currency: v.pipe(
        v.string(),
        v.description('Currency in which the price targets values are quoted'),
        v.metadata({ examples: ['USD'] }),
      ),
    }),
    v.description('Price target information'),
  ),
  v.metadata({ ref: 'GetPriceTarget_200_response_price_target' }),
)

export type GetPriceTarget200ResponsePriceTarget = v.InferOutput<
  typeof GetPriceTarget200ResponsePriceTargetSchema
>

export const GetPriceTarget200ResponseSchema = v.pipe(
  v.object({
    meta: GetPriceTarget200ResponseMetaSchema,
    price_target: GetPriceTarget200ResponsePriceTargetSchema,
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetPriceTarget_200_response' }),
)

export type GetPriceTarget200Response = v.InferOutput<typeof GetPriceTarget200ResponseSchema>

export const GetProfile200ResponseSchema = v.pipe(
  v.object({
    symbol: v.pipe(
      v.string(),
      v.description('Ticker of the company'),
      v.metadata({ examples: ['AAPL'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Name of the company'),
      v.metadata({ examples: ['Apple Inc'] }),
    ),
    exchange: v.pipe(
      v.string(),
      v.description('Exchange name where the company is listed'),
      v.metadata({ examples: ['NASDAQ'] }),
    ),
    mic_code: v.pipe(
      v.string(),
      v.description('Market Identifier Code (MIC) under ISO 10383 standard'),
      v.metadata({ examples: ['XNAS'] }),
    ),
    sector: v.optional(
      v.pipe(
        v.string(),
        v.description('Sector at which the company operates'),
        v.metadata({ examples: ['Technology'] }),
      ),
    ),
    industry: v.optional(
      v.pipe(
        v.string(),
        v.description('Industry at which company operates'),
        v.metadata({ examples: ['Consumer Electronics'] }),
      ),
    ),
    employees: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of employees in the company'),
        v.metadata({ examples: [147000] }),
      ),
    ),
    website: v.optional(
      v.pipe(
        v.string(),
        v.description('Website of the company'),
        v.metadata({ examples: ['http://www.apple.com'] }),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('Description of the company activities'),
        v.metadata({
          examples: [
            'Apple Inc. designs, manufactures, and markets smartphones, personal computers, tablets, wearables, and...',
          ],
        }),
      ),
    ),
    type: v.optional(
      v.pipe(
        v.string(),
        v.description('Issue type of the stock'),
        v.metadata({ examples: ['Common Stock'] }),
      ),
    ),
    CEO: v.optional(
      v.pipe(
        v.string(),
        v.description('Name of the CEO of the company'),
        v.metadata({ examples: ['Mr. Timothy D. Cook'] }),
      ),
    ),
    address: v.optional(
      v.pipe(
        v.string(),
        v.description('Street address of the company if presented'),
        v.metadata({ examples: ['One Apple Park Way'] }),
      ),
    ),
    address2: v.optional(
      v.pipe(
        v.string(),
        v.description('Secondary address of the company if presented'),
        v.metadata({ examples: ['Cupertino, CA 95014'] }),
      ),
    ),
    city: v.optional(
      v.pipe(
        v.string(),
        v.description('City of the company if presented'),
        v.metadata({ examples: ['Cupertino'] }),
      ),
    ),
    zip: v.optional(
      v.pipe(
        v.string(),
        v.description('ZIP code of the company if presented'),
        v.metadata({ examples: ['95014'] }),
      ),
    ),
    state: v.optional(
      v.pipe(
        v.string(),
        v.description('State of the company if presented'),
        v.metadata({ examples: ['CA'] }),
      ),
    ),
    country: v.optional(
      v.pipe(
        v.string(),
        v.description('Country of the company if presented'),
        v.metadata({ examples: ['US'] }),
      ),
    ),
    phone: v.optional(
      v.pipe(
        v.string(),
        v.description('Phone number of the company if presented'),
        v.metadata({ examples: ['408-996-1010'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetProfile_200_response' }),
)

export type GetProfile200Response = v.InferOutput<typeof GetProfile200ResponseSchema>

export const GetQuote200ResponseFiftyTwoWeekSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        low: v.pipe(
          v.string(),
          v.description('52-week low price'),
          v.metadata({ examples: ['103.10000'] }),
        ),
        high: v.pipe(
          v.string(),
          v.description('52-week high price'),
          v.metadata({ examples: ['157.25999'] }),
        ),
        low_change: v.pipe(
          v.string(),
          v.description('Current price - 52-week low'),
          v.metadata({ examples: ['45.75001'] }),
        ),
        high_change: v.pipe(
          v.string(),
          v.description('Current price - 52-week high'),
          v.metadata({ examples: ['-8.40999'] }),
        ),
        low_change_percent: v.pipe(
          v.string(),
          v.description('Percentage change from 52-week low'),
          v.metadata({ examples: ['44.37440'] }),
        ),
        high_change_percent: v.pipe(
          v.string(),
          v.description('Percentage change from 52-week high'),
          v.metadata({ examples: ['-5.34782'] }),
        ),
        range: v.pipe(
          v.string(),
          v.description('Range between 52-week low and high'),
          v.metadata({ examples: ['103.099998 - 157.259995'] }),
        ),
      }),
    ),
    v.description('Collection of 52-week metrics'),
  ),
  v.metadata({ ref: 'GetQuote_200_response_fifty_two_week' }),
)

export type GetQuote200ResponseFiftyTwoWeek = v.InferOutput<
  typeof GetQuote200ResponseFiftyTwoWeekSchema
>

export const GetQuote200ResponseSchema = v.pipe(
  v.object({
    symbol: v.pipe(v.string(), v.description('Symbol passed'), v.metadata({ examples: ['AAPL'] })),
    name: v.pipe(
      v.string(),
      v.description('Name of the instrument'),
      v.metadata({ examples: ['Apple Inc'] }),
    ),
    exchange: v.optional(
      v.pipe(
        v.string(),
        v.description('Exchange where instrument is traded'),
        v.metadata({ examples: ['NASDAQ'] }),
      ),
    ),
    mic_code: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Market identifier code (MIC) under ISO 10383 standard. Available for stocks, ETFs, mutual funds, bonds',
        ),
        v.metadata({ examples: ['XNAS'] }),
      ),
    ),
    currency: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Currency in which the equity is denominated. Available for stocks, ETFs, mutual funds, bonds',
        ),
        v.metadata({ examples: ['USD'] }),
      ),
    ),
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in defined timezone referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2021-09-16'] }),
    ),
    timestamp: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp representing the opening candle of the specified interval'),
      v.metadata({ examples: [1631772000] }),
    ),
    last_quote_at: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unix timestamp of last minute candle'),
        v.metadata({ examples: [1631772000] }),
      ),
    ),
    open: v.pipe(
      v.string(),
      v.description('Price at the opening of current bar'),
      v.metadata({ examples: ['148.44000'] }),
    ),
    high: v.pipe(
      v.string(),
      v.description('Highest price which occurred during the current bar'),
      v.metadata({ examples: ['148.96840'] }),
    ),
    low: v.pipe(
      v.string(),
      v.description('Lowest price which occurred during the current bar'),
      v.metadata({ examples: ['147.22099'] }),
    ),
    close: v.pipe(
      v.string(),
      v.description('Close price at the end of the bar'),
      v.metadata({ examples: ['148.85001'] }),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description('Trading volume during the bar. Available not for all instrument types'),
        v.metadata({ examples: ['67903927'] }),
      ),
    ),
    previous_close: v.pipe(
      v.string(),
      v.description('Close price at the end of the previous bar'),
      v.metadata({ examples: ['149.09000'] }),
    ),
    change: v.pipe(
      v.string(),
      v.description('Close - previous_close'),
      v.metadata({ examples: ['-0.23999'] }),
    ),
    percent_change: v.pipe(
      v.string(),
      v.description('(Close - previous_close) / previous_close * 100'),
      v.metadata({ examples: ['-0.16097'] }),
    ),
    average_volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Average volume of the specified period. Available not for all instrument types',
        ),
        v.metadata({ examples: ['83571571'] }),
      ),
    ),
    rolling_1d_change: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Percent change in price between the current and the backward one, where period is 1 day. Available for crypto',
        ),
        v.metadata({ examples: ['123.123'] }),
      ),
    ),
    rolling_7d_change: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Percent change in price between the current and the backward one, where period is 7 days. Available for crypto',
        ),
        v.metadata({ examples: ['123.123'] }),
      ),
    ),
    rolling_change: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Percent change in price between the current and the backward one, where period specified in request param rolling_period. Available for crypto',
        ),
        v.metadata({ examples: ['123.123'] }),
      ),
    ),
    is_market_open: v.pipe(
      v.boolean(),
      v.description('True if market is open; false if closed'),
      v.metadata({ examples: [false] }),
    ),
    fifty_two_week: GetQuote200ResponseFiftyTwoWeekSchema,
    extended_change: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Diff between the regular close price and the latest extended price. Displayed only if prepost is true',
        ),
        v.metadata({ examples: ['0.09'] }),
      ),
    ),
    extended_percent_change: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Percent change in price between the regular close price and the latest extended price. Displayed only if prepost is true',
        ),
        v.metadata({ examples: ['0.05'] }),
      ),
    ),
    extended_price: v.optional(
      v.pipe(
        v.string(),
        v.description('Latest extended price. Displayed only if prepost is true'),
        v.metadata({ examples: ['125.22'] }),
      ),
    ),
    extended_timestamp: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Unix timestamp of the last extended price. Displayed only if prepost is true',
        ),
        v.metadata({ examples: [1649845281] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetQuote_200_response' }),
)

export type GetQuote200Response = v.InferOutput<typeof GetQuote200ResponseSchema>

export const GetRecommendations200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.object({
      symbol: v.pipe(
        v.string(),
        v.description('Symbol ticker of the instrument'),
        v.metadata({ examples: ['AAPL'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of the instrument'),
        v.metadata({ examples: ['Apple Inc'] }),
      ),
      currency: v.pipe(
        v.string(),
        v.description('Currency in which the instrument is traded'),
        v.metadata({ examples: ['USD'] }),
      ),
      exchange_timezone: v.pipe(
        v.string(),
        v.description('Timezone of the exchange'),
        v.metadata({ examples: ['America/New_York'] }),
      ),
      exchange: v.pipe(
        v.string(),
        v.description('Exchange where the instrument is traded'),
        v.metadata({ examples: ['NASDAQ'] }),
      ),
      mic_code: v.pipe(
        v.string(),
        v.description('Market identifier code (MIC) under ISO 10383 standard'),
        v.metadata({ examples: ['XNGS'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('Type of the instrument'),
        v.metadata({ examples: ['Common Stock'] }),
      ),
    }),
    v.description('Metadata about the symbol'),
  ),
  v.metadata({ ref: 'GetRecommendations_200_response_meta' }),
)

export type GetRecommendations200ResponseMeta = v.InferOutput<
  typeof GetRecommendations200ResponseMetaSchema
>

export const GetRecommendations200ResponseTrendsCurrentMonthSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        strong_buy: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Number of analysts that give a strong buy recommendation'),
          v.metadata({ examples: [13] }),
        ),
        buy: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Number of analysts that give a buy recommendation'),
          v.metadata({ examples: [20] }),
        ),
        hold: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Number of analysts that give a hold recommendation'),
          v.metadata({ examples: [8] }),
        ),
        sell: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Number of analysts that give a sell recommendation'),
          v.metadata({ examples: [0] }),
        ),
        strong_sell: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Number of analysts that give a strong sell recommendation'),
          v.metadata({ examples: [0] }),
        ),
      }),
    ),
    v.description('Current month recommendations'),
  ),
  v.metadata({ ref: 'GetRecommendations_200_response_trends_current_month' }),
)

export type GetRecommendations200ResponseTrendsCurrentMonth = v.InferOutput<
  typeof GetRecommendations200ResponseTrendsCurrentMonthSchema
>

export const GetRecommendations200ResponseTrendsPreviousMonthSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        strong_buy: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Number of analysts that give a strong buy recommendation'),
          v.metadata({ examples: [13] }),
        ),
        buy: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Number of analysts that give a buy recommendation'),
          v.metadata({ examples: [20] }),
        ),
        hold: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Number of analysts that give a hold recommendation'),
          v.metadata({ examples: [8] }),
        ),
        sell: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Number of analysts that give a sell recommendation'),
          v.metadata({ examples: [0] }),
        ),
        strong_sell: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Number of analysts that give a strong sell recommendation'),
          v.metadata({ examples: [0] }),
        ),
      }),
    ),
    v.description('Previous month recommendations'),
  ),
  v.metadata({ ref: 'GetRecommendations_200_response_trends_previous_month' }),
)

export type GetRecommendations200ResponseTrendsPreviousMonth = v.InferOutput<
  typeof GetRecommendations200ResponseTrendsPreviousMonthSchema
>

export const GetRecommendations200ResponseTrends2MonthsAgoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        strong_buy: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Number of analysts that give a strong buy recommendation'),
          v.metadata({ examples: [13] }),
        ),
        buy: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Number of analysts that give a buy recommendation'),
          v.metadata({ examples: [20] }),
        ),
        hold: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Number of analysts that give a hold recommendation'),
          v.metadata({ examples: [8] }),
        ),
        sell: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Number of analysts that give a sell recommendation'),
          v.metadata({ examples: [0] }),
        ),
        strong_sell: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Number of analysts that give a strong sell recommendation'),
          v.metadata({ examples: [0] }),
        ),
      }),
    ),
    v.description('Two months ago recommendations'),
  ),
  v.metadata({ ref: 'GetRecommendations_200_response_trends_2_months_ago' }),
)

export type GetRecommendations200ResponseTrends2MonthsAgo = v.InferOutput<
  typeof GetRecommendations200ResponseTrends2MonthsAgoSchema
>

export const GetRecommendations200ResponseTrends3MonthsAgoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        strong_buy: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Number of analysts that give a strong buy recommendation'),
          v.metadata({ examples: [13] }),
        ),
        buy: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Number of analysts that give a buy recommendation'),
          v.metadata({ examples: [20] }),
        ),
        hold: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Number of analysts that give a hold recommendation'),
          v.metadata({ examples: [8] }),
        ),
        sell: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Number of analysts that give a sell recommendation'),
          v.metadata({ examples: [0] }),
        ),
        strong_sell: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Number of analysts that give a strong sell recommendation'),
          v.metadata({ examples: [0] }),
        ),
      }),
    ),
    v.description('Three months ago recommendations'),
  ),
  v.metadata({ ref: 'GetRecommendations_200_response_trends_3_months_ago' }),
)

export type GetRecommendations200ResponseTrends3MonthsAgo = v.InferOutput<
  typeof GetRecommendations200ResponseTrends3MonthsAgoSchema
>

export const GetRecommendations200ResponseTrendsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        current_month: GetRecommendations200ResponseTrendsCurrentMonthSchema,
        previous_month: GetRecommendations200ResponseTrendsPreviousMonthSchema,
        '2_months_ago': GetRecommendations200ResponseTrends2MonthsAgoSchema,
        '3_months_ago': GetRecommendations200ResponseTrends3MonthsAgoSchema,
      }),
    ),
    v.description('Analyst recommendations trends'),
  ),
  v.metadata({ ref: 'GetRecommendations_200_response_trends' }),
)

export type GetRecommendations200ResponseTrends = v.InferOutput<
  typeof GetRecommendations200ResponseTrendsSchema
>

export const GetRecommendations200ResponseSchema = v.pipe(
  v.object({
    meta: GetRecommendations200ResponseMetaSchema,
    trends: GetRecommendations200ResponseTrendsSchema,
    rating: v.optional(
      v.pipe(
        v.number(),
        v.description(
          "Rating from 0 to 10 represents overall analysts' recommendation. 0 to 2 - strong sell, 2 to 4 - sell, 4 to 6 - hold, 6 to 8 - buy, 8 to 10 - strong buy.",
        ),
        v.metadata({ examples: [8.2] }),
      ),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetRecommendations_200_response' }),
)

export type GetRecommendations200Response = v.InferOutput<
  typeof GetRecommendations200ResponseSchema
>

export const GetRevenueEstimate200ResponseRevenueEstimateInnerSchema = v.pipe(
  v.partial(
    v.object({
      date: v.pipe(
        v.string(),
        v.description('Date of the estimate'),
        v.metadata({ examples: ['2022-09-30'] }),
      ),
      period: v.pipe(
        v.string(),
        v.description(
          'Period of estimation, can be `current_quarter`, `next_quarter`, `current_year`, or `next_year`',
        ),
        v.metadata({ examples: ['current_quarter'] }),
      ),
      number_of_analysts: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of analysts that made the estimation'),
        v.metadata({ examples: [24] }),
      ),
      avg_estimate: v.pipe(
        v.number(),
        v.description('Average estimation across analysts'),
        v.metadata({ examples: [88631500000] }),
      ),
      low_estimate: v.pipe(
        v.number(),
        v.description('Lowest estimation given by an analyst'),
        v.metadata({ examples: [85144300000] }),
      ),
      high_estimate: v.pipe(
        v.number(),
        v.description('Highest estimation given by an analyst'),
        v.metadata({ examples: [92794900000] }),
      ),
      year_ago_sales: v.pipe(
        v.number(),
        v.description('Total revenue received a year ago relative to period'),
        v.metadata({ examples: [83360000000] }),
      ),
      sales_growth: v.pipe(
        v.number(),
        v.description(
          'Estimated sales growth of the period in relation to year-ago sales in prc (%)',
        ),
        v.metadata({ examples: [0.06] }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetRevenueEstimate_200_response_revenue_estimate_inner' }),
)

export type GetRevenueEstimate200ResponseRevenueEstimateInner = v.InferOutput<
  typeof GetRevenueEstimate200ResponseRevenueEstimateInnerSchema
>

export const GetRevenueEstimate200ResponseSchema = v.pipe(
  v.object({
    meta: GetEarningsEstimate200ResponseMetaSchema,
    revenue_estimate: v.pipe(
      v.array(GetRevenueEstimate200ResponseRevenueEstimateInnerSchema),
      v.description('Revenue estimate data'),
    ),
    status: v.pipe(
      v.string(),
      v.description('Status of the response'),
      v.metadata({ examples: ['ok'] }),
    ),
  }),
  v.metadata({ ref: 'GetRevenueEstimate_200_response' }),
)

export type GetRevenueEstimate200Response = v.InferOutput<
  typeof GetRevenueEstimate200ResponseSchema
>

export const GetTimeSeriesRoc200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['ROC - Rate of change'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The time period used for calculation'),
        v.metadata({ examples: [9] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesRoc_200_response_meta_indicator' }),
)

export type GetTimeSeriesRoc200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesRoc200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesRoc200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesRoc200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesRoc_200_response_meta' }),
)

export type GetTimeSeriesRoc200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesRoc200ResponseMetaSchema
>

export const GetTimeSeriesRoc200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    roc: v.pipe(v.string(), v.description('roc value'), v.metadata({ examples: ['-0.56383'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesRoc_200_response_values_inner' }),
)

export type GetTimeSeriesRoc200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesRoc200ResponseValuesInnerSchema
>

export const GetTimeSeriesRoc200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesRoc200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesRoc200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesRoc_200_response' }),
)

export type GetTimeSeriesRoc200Response = v.InferOutput<typeof GetTimeSeriesRoc200ResponseSchema>

export const GetTimeSeriesRocp200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['ROCP - Rate of change percentage'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of periods to average over'),
        v.metadata({ examples: [9] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesRocp_200_response_meta_indicator' }),
)

export type GetTimeSeriesRocp200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesRocp200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesRocp200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesRocp200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesRocp_200_response_meta' }),
)

export type GetTimeSeriesRocp200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesRocp200ResponseMetaSchema
>

export const GetTimeSeriesRocp200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    rocp: v.pipe(v.string(), v.description('ROCP value'), v.metadata({ examples: ['-0.00564'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesRocp_200_response_values_inner' }),
)

export type GetTimeSeriesRocp200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesRocp200ResponseValuesInnerSchema
>

export const GetTimeSeriesRocp200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesRocp200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesRocp200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesRocp_200_response' }),
)

export type GetTimeSeriesRocp200Response = v.InferOutput<typeof GetTimeSeriesRocp200ResponseSchema>

export const GetTimeSeriesRocr200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['ROCR - Rate of change ratio'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of periods to average over'),
        v.metadata({ examples: [9] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesRocr_200_response_meta_indicator' }),
)

export type GetTimeSeriesRocr200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesRocr200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesRocr200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesRocr200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesRocr_200_response_meta' }),
)

export type GetTimeSeriesRocr200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesRocr200ResponseMetaSchema
>

export const GetTimeSeriesRocr200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    rocr: v.pipe(v.string(), v.description('ROCR value'), v.metadata({ examples: ['0.99436'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesRocr_200_response_values_inner' }),
)

export type GetTimeSeriesRocr200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesRocr200ResponseValuesInnerSchema
>

export const GetTimeSeriesRocr200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesRocr200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesRocr200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesRocr_200_response' }),
)

export type GetTimeSeriesRocr200Response = v.InferOutput<typeof GetTimeSeriesRocr200ResponseSchema>

export const GetTimeSeriesRocr100200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['ROCR100 - Rate of change ratio 100 scale'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The time period used for calculation in the indicator'),
        v.metadata({ examples: [9] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesRocr100_200_response_meta_indicator' }),
)

export type GetTimeSeriesRocr100200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesRocr100200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesRocr100200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesRocr100200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesRocr100_200_response_meta' }),
)

export type GetTimeSeriesRocr100200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesRocr100200ResponseMetaSchema
>

export const GetTimeSeriesRocr100200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    rocr100: v.pipe(
      v.string(),
      v.description('rocr100 value'),
      v.metadata({ examples: ['99.43617'] }),
    ),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesRocr100_200_response_values_inner' }),
)

export type GetTimeSeriesRocr100200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesRocr100200ResponseValuesInnerSchema
>

export const GetTimeSeriesRocr100200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesRocr100200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesRocr100200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesRocr100_200_response' }),
)

export type GetTimeSeriesRocr100200Response = v.InferOutput<
  typeof GetTimeSeriesRocr100200ResponseSchema
>

export const GetTimeSeriesRsi200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['RSI - Relative Strength Index'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The time period used for calculation in the indicator'),
        v.metadata({ examples: [14] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesRsi_200_response_meta_indicator' }),
)

export type GetTimeSeriesRsi200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesRsi200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesRsi200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesRsi200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesRsi_200_response_meta' }),
)

export type GetTimeSeriesRsi200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesRsi200ResponseMetaSchema
>

export const GetTimeSeriesRsi200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    rsi: v.pipe(v.string(), v.description('RSI value'), v.metadata({ examples: ['16.57887'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesRsi_200_response_values_inner' }),
)

export type GetTimeSeriesRsi200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesRsi200ResponseValuesInnerSchema
>

export const GetTimeSeriesRsi200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesRsi200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesRsi200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesRsi_200_response' }),
)

export type GetTimeSeriesRsi200Response = v.InferOutput<typeof GetTimeSeriesRsi200ResponseSchema>

export const GetTimeSeriesRvol200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['RVOL - Relative Volume Indicator'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The time period used for calculation in the indicator'),
        v.metadata({ examples: [14] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesRvol_200_response_meta_indicator' }),
)

export type GetTimeSeriesRvol200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesRvol200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesRvol200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesRvol200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesRvol_200_response_meta' }),
)

export type GetTimeSeriesRvol200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesRvol200ResponseMetaSchema
>

export const GetTimeSeriesRvol200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    rvol: v.pipe(v.string(), v.description('RVOL value'), v.metadata({ examples: ['2.9054'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesRvol_200_response_values_inner' }),
)

export type GetTimeSeriesRvol200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesRvol200ResponseValuesInnerSchema
>

export const GetTimeSeriesRvol200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesRvol200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesRvol200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesRvol_200_response' }),
)

export type GetTimeSeriesRvol200Response = v.InferOutput<typeof GetTimeSeriesRvol200ResponseSchema>

export const GetSourceSanctionedEntities200ResponseSchema = v.pipe(
  v.object({
    sanctions: v.pipe(
      v.array(ResponseSanctionedEntitiySchema),
      v.description('List of sanctioned entities'),
    ),
    count: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Total number of sanctioned entities'),
      v.metadata({ examples: [143] }),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetSourceSanctionedEntities_200_response' }),
)

export type GetSourceSanctionedEntities200Response = v.InferOutput<
  typeof GetSourceSanctionedEntities200ResponseSchema
>

export const GetTimeSeriesSar200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['SAR - Parabolic SAR'] }),
      ),
      acceleration: v.pipe(
        v.number(),
        v.description('The acceleration factor used in the indicator calculation'),
        v.metadata({ examples: [0.02] }),
      ),
      maximum: v.pipe(
        v.number(),
        v.description('The maximum value considered for the indicator calculation'),
        v.metadata({ examples: [0.2] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesSar_200_response_meta_indicator' }),
)

export type GetTimeSeriesSar200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesSar200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesSar200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesSar200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesSar_200_response_meta' }),
)

export type GetTimeSeriesSar200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesSar200ResponseMetaSchema
>

export const GetTimeSeriesSar200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    sar: v.pipe(v.string(), v.description('SAR value'), v.metadata({ examples: ['201.54365'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesSar_200_response_values_inner' }),
)

export type GetTimeSeriesSar200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesSar200ResponseValuesInnerSchema
>

export const GetTimeSeriesSar200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesSar200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesSar200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesSar_200_response' }),
)

export type GetTimeSeriesSar200Response = v.InferOutput<typeof GetTimeSeriesSar200ResponseSchema>

export const GetTimeSeriesSarExt200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['SAREXT - Parabolic SAR Extended'] }),
      ),
      start_value: v.pipe(
        v.number(),
        v.description('The initial value for the indicator calculation'),
        v.metadata({ examples: [0] }),
      ),
      offset_on_reverse: v.pipe(
        v.number(),
        v.description("The adjustment applied when the indicator's direction changes"),
        v.metadata({ examples: [0] }),
      ),
      acceleration_limit_long: v.pipe(
        v.number(),
        v.description('The maximum acceleration value for long positions'),
        v.metadata({ examples: [0.02] }),
      ),
      acceleration_long: v.pipe(
        v.number(),
        v.description('The acceleration value for long positions'),
        v.metadata({ examples: [0.02] }),
      ),
      acceleration_max_long: v.pipe(
        v.number(),
        v.description('The highest allowed acceleration for long positions'),
        v.metadata({ examples: [0.2] }),
      ),
      acceleration_limit_short: v.pipe(
        v.number(),
        v.description('The maximum acceleration value for short positions'),
        v.metadata({ examples: [0.02] }),
      ),
      acceleration_short: v.pipe(
        v.number(),
        v.description('The acceleration value for short positions'),
        v.metadata({ examples: [0.02] }),
      ),
      acceleration_max_short: v.pipe(
        v.number(),
        v.description('The highest allowed acceleration for short positions'),
        v.metadata({ examples: [0.2] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesSarExt_200_response_meta_indicator' }),
)

export type GetTimeSeriesSarExt200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesSarExt200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesSarExt200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesSarExt200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesSarExt_200_response_meta' }),
)

export type GetTimeSeriesSarExt200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesSarExt200ResponseMetaSchema
>

export const GetTimeSeriesSarExt200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2025-04-02'] }),
    ),
    sarext: v.pipe(
      v.string(),
      v.description('SAREXT value'),
      v.metadata({ examples: ['214.059460'] }),
    ),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesSarExt_200_response_values_inner' }),
)

export type GetTimeSeriesSarExt200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesSarExt200ResponseValuesInnerSchema
>

export const GetTimeSeriesSarExt200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesSarExt200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesSarExt200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesSarExt_200_response' }),
)

export type GetTimeSeriesSarExt200Response = v.InferOutput<
  typeof GetTimeSeriesSarExt200ResponseSchema
>

export const GetTimeSeriesSma200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['SMA - Simple Moving Average'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The time period used for calculation in the indicator'),
        v.metadata({ examples: [9] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesSma_200_response_meta_indicator' }),
)

export type GetTimeSeriesSma200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesSma200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesSma200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesSma200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesSma_200_response_meta' }),
)

export type GetTimeSeriesSma200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesSma200ResponseMetaSchema
>

export const GetTimeSeriesSma200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    sma: v.pipe(v.string(), v.description('SMA value'), v.metadata({ examples: ['201.41205'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesSma_200_response_values_inner' }),
)

export type GetTimeSeriesSma200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesSma200ResponseValuesInnerSchema
>

export const GetTimeSeriesSma200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesSma200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesSma200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesSma_200_response' }),
)

export type GetTimeSeriesSma200Response = v.InferOutput<typeof GetTimeSeriesSma200ResponseSchema>

export const GetSplits200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.object({
      symbol: v.pipe(
        v.string(),
        v.description('Ticker symbol of instrument'),
        v.metadata({ examples: ['AAPL'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of the instrument'),
        v.metadata({ examples: ['Apple Inc'] }),
      ),
      currency: v.pipe(
        v.string(),
        v.description('Currency in which the instrument is denominated'),
        v.metadata({ examples: ['USD'] }),
      ),
      exchange: v.pipe(
        v.string(),
        v.description('Exchange where instrument is traded'),
        v.metadata({ examples: ['NASDAQ'] }),
      ),
      mic_code: v.pipe(
        v.string(),
        v.description('Market identifier code (MIC) under ISO 10383 standard'),
        v.metadata({ examples: ['XNAS'] }),
      ),
      exchange_timezone: v.pipe(
        v.string(),
        v.description('Timezone of the exchange'),
        v.metadata({ examples: ['America/New_York'] }),
      ),
    }),
    v.description('Metadata about the instrument'),
  ),
  v.metadata({ ref: 'GetSplits_200_response_meta' }),
)

export type GetSplits200ResponseMeta = v.InferOutput<typeof GetSplits200ResponseMetaSchema>

export const GetSplits200ResponseSplitsInnerSchema = v.pipe(
  v.object({
    date: v.pipe(
      v.string(),
      v.description('Stands for the split date'),
      v.metadata({ examples: ['2020-08-31'] }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Specification of the split event'),
      v.metadata({ examples: ['4-for-1 split'] }),
    ),
    ratio: v.pipe(
      v.number(),
      v.description(
        "The ratio by which the number of a company's outstanding shares of stock are increased following a stock split. For example, a `4-for-1 split` results in four times as many outstanding shares, with each share selling at one forth of its pre-split price",
      ),
      v.metadata({ examples: [0.25] }),
    ),
    from_factor: v.pipe(
      v.number(),
      v.description('From factor of the split'),
      v.metadata({ examples: [4] }),
    ),
    to_factor: v.pipe(
      v.number(),
      v.description('To factor of the split'),
      v.metadata({ examples: [1] }),
    ),
  }),
  v.metadata({ ref: 'GetSplits_200_response_splits_inner' }),
)

export type GetSplits200ResponseSplitsInner = v.InferOutput<
  typeof GetSplits200ResponseSplitsInnerSchema
>

export const GetSplits200ResponseSchema = v.pipe(
  v.object({
    meta: GetSplits200ResponseMetaSchema,
    splits: v.pipe(
      v.array(GetSplits200ResponseSplitsInnerSchema),
      v.description('List of stock splits'),
    ),
  }),
  v.metadata({ ref: 'GetSplits_200_response' }),
)

export type GetSplits200Response = v.InferOutput<typeof GetSplits200ResponseSchema>

export const GetTimeSeriesSqrt200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['SQRT - Square Root'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesSqrt_200_response_meta_indicator' }),
)

export type GetTimeSeriesSqrt200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesSqrt200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesSqrt200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesSqrt200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesSqrt_200_response_meta' }),
)

export type GetTimeSeriesSqrt200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesSqrt200ResponseMetaSchema
>

export const GetTimeSeriesSqrt200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    sqrt: v.pipe(v.string(), v.description('SQRT value'), v.metadata({ examples: ['14.17921'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesSqrt_200_response_values_inner' }),
)

export type GetTimeSeriesSqrt200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesSqrt200ResponseValuesInnerSchema
>

export const GetTimeSeriesSqrt200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesSqrt200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesSqrt200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesSqrt_200_response' }),
)

export type GetTimeSeriesSqrt200Response = v.InferOutput<typeof GetTimeSeriesSqrt200ResponseSchema>

export const GetStatistics200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.object({
      symbol: v.pipe(
        v.string(),
        v.description('Symbol ticker of instrument'),
        v.metadata({ examples: ['AAPL'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of the company'),
        v.metadata({ examples: ['Apple Inc'] }),
      ),
      currency: v.pipe(
        v.string(),
        v.description('Currency of the instrument'),
        v.metadata({ examples: ['USD'] }),
      ),
      exchange: v.pipe(
        v.string(),
        v.description('Exchange where instrument is traded'),
        v.metadata({ examples: ['NASDAQ'] }),
      ),
      mic_code: v.pipe(
        v.string(),
        v.description('Market identifier code (MIC) under ISO 10383 standard'),
        v.metadata({ examples: ['XNAS'] }),
      ),
      exchange_timezone: v.pipe(
        v.string(),
        v.description('Timezone of the exchange'),
        v.metadata({ examples: ['America/New_York'] }),
      ),
    }),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetStatistics_200_response_meta' }),
)

export type GetStatistics200ResponseMeta = v.InferOutput<typeof GetStatistics200ResponseMetaSchema>

export const GetStatistics200ResponseStatisticsValuationsMetricsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        market_capitalization: v.pipe(
          v.number(),
          v.description("Refers to the market value of the company's outstanding shares"),
          v.metadata({ examples: [2546807865344] }),
        ),
        enterprise_value: v.pipe(
          v.number(),
          v.description(
            'Refers to enterprise value (EV) of the company, often used as a more comprehensive alternative to market capitalization',
          ),
          v.metadata({ examples: [2620597731328] }),
        ),
        trailing_pe: v.pipe(
          v.number(),
          v.description(
            'Refers to the trailing price-to-earnings (P/E). It is calculated by taking the current stock price and dividing it by the trailing earnings per share (EPS) for the past 12 months',
          ),
          v.metadata({ examples: [30.162493] }),
        ),
        forward_pe: v.pipe(
          v.number(),
          v.description(
            'Refers to the forward price-to-earnings ratio. It is calculated by dividing the current share price by the estimated future earnings per share',
          ),
          v.metadata({ examples: [26.982489] }),
        ),
        peg_ratio: v.pipe(
          v.number(),
          v.description(
            'The price/earnings to growth (PEG) ratio is a price-to-earnings ratio divided by the growth rate of the earnings',
          ),
          v.metadata({ examples: [1.4] }),
        ),
        price_to_sales_ttm: v.pipe(
          v.number(),
          v.description(
            'The price-to-sales (P/S) ratio is a valuation ratio that compares the market capitalization to its revenues over the last 12 months',
          ),
          v.metadata({ examples: [7.336227] }),
        ),
        price_to_book_mrq: v.pipe(
          v.number(),
          v.description(
            'The price-to-book (P/B) ratio is equal to the current share price divided by the book value of all shares (BVPS) over the last quarter',
          ),
          v.metadata({ examples: [39.68831] }),
        ),
        enterprise_to_revenue: v.pipe(
          v.number(),
          v.description(
            'The enterprise value-to-revenue multiple (EV/R) is a measure that compares enterprise value to revenue',
          ),
          v.metadata({ examples: [7.549] }),
        ),
        enterprise_to_ebitda: v.pipe(
          v.number(),
          v.description(
            'The enterprise value-to-ebitda multiple (EV/EBITDA) is a measure that compares enterprise value to EBITDA',
          ),
          v.metadata({ examples: [23.623] }),
        ),
      }),
    ),
    v.description('Valuation metrics of the company'),
  ),
  v.metadata({ ref: 'GetStatistics_200_response_statistics_valuations_metrics' }),
)

export type GetStatistics200ResponseStatisticsValuationsMetrics = v.InferOutput<
  typeof GetStatistics200ResponseStatisticsValuationsMetricsSchema
>

export const GetStatistics200ResponseStatisticsFinancialsIncomeStatementSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        revenue_ttm: v.pipe(
          v.number(),
          v.description('Refers to total revenue over the last 12 months'),
          v.metadata({ examples: [347155005440] }),
        ),
        revenue_per_share_ttm: v.pipe(
          v.number(),
          v.description('Refers to revenue per share over the last 12 months'),
          v.metadata({ examples: [20.61] }),
        ),
        quarterly_revenue_growth: v.pipe(
          v.number(),
          v.description('Refers to quarterly revenue growth year over year'),
          v.metadata({ examples: [0.364] }),
        ),
        gross_profit_ttm: v.pipe(
          v.number(),
          v.description('Refers to gross profit over the last 12 months'),
          v.metadata({ examples: [104956000000] }),
        ),
        ebitda: v.pipe(
          v.number(),
          v.description(
            'Refers to EBITDA (earnings before interest, taxes, depreciation, and amortization) measure; EBITDA is not calculated for banks',
          ),
          v.metadata({ examples: [110934999040] }),
        ),
        net_income_to_common_ttm: v.pipe(
          v.number(),
          v.description('Refers to net income applicable to common shares over the last 12 months'),
          v.metadata({ examples: [86801997824] }),
        ),
        diluted_eps_ttm: v.pipe(
          v.number(),
          v.description('Refers to diluted EPS measure over the last 12 months'),
          v.metadata({ examples: [5.108] }),
        ),
        quarterly_earnings_growth_yoy: v.pipe(
          v.number(),
          v.description('Refers to quarterly earnings growth year over year'),
          v.metadata({ examples: [0.932] }),
        ),
      }),
    ),
    v.description('Income statement information'),
  ),
  v.metadata({ ref: 'GetStatistics_200_response_statistics_financials_income_statement' }),
)

export type GetStatistics200ResponseStatisticsFinancialsIncomeStatement = v.InferOutput<
  typeof GetStatistics200ResponseStatisticsFinancialsIncomeStatementSchema
>

export const GetStatistics200ResponseStatisticsFinancialsBalanceSheetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        total_cash_mrq: v.pipe(
          v.number(),
          v.description('Refers to total cash measure for the most recent quarter'),
          v.metadata({ examples: [61696000000] }),
        ),
        total_cash_per_share_mrq: v.pipe(
          v.number(),
          v.description('Refers to total cash per share measure for the most recent quarter'),
          v.metadata({ examples: [3.732] }),
        ),
        total_debt_mrq: v.pipe(
          v.number(),
          v.description('Refers to total debt measure for the most recent quarter'),
          v.metadata({ examples: [135491002368] }),
        ),
        total_debt_to_equity_mrq: v.pipe(
          v.number(),
          v.description('Refers to total debt to equity measure for the most recent quarter'),
          v.metadata({ examples: [210.782] }),
        ),
        current_ratio_mrq: v.pipe(
          v.number(),
          v.description(
            'Refers to current ratio (total assets / total liabilities) ratio for the most recent quarter',
          ),
          v.metadata({ examples: [1.062] }),
        ),
        book_value_per_share_mrq: v.pipe(
          v.number(),
          v.description('Refers to book value per share (BVPS) ratio for the most recent quarter'),
          v.metadata({ examples: [3.882] }),
        ),
      }),
    ),
    v.description('Balance sheet information'),
  ),
  v.metadata({ ref: 'GetStatistics_200_response_statistics_financials_balance_sheet' }),
)

export type GetStatistics200ResponseStatisticsFinancialsBalanceSheet = v.InferOutput<
  typeof GetStatistics200ResponseStatisticsFinancialsBalanceSheetSchema
>

export const GetStatistics200ResponseStatisticsFinancialsCashFlowSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        operating_cash_flow_ttm: v.pipe(
          v.number(),
          v.description('Refers to operating cash flow measure over the last 12 months'),
          v.metadata({ examples: [104414003200] }),
        ),
        levered_free_cash_flow_ttm: v.pipe(
          v.number(),
          v.description('Refers to levered free cash flow measure over the last 12 months'),
          v.metadata({ examples: [80625876992] }),
        ),
      }),
    ),
    v.description('Cash flow information'),
  ),
  v.metadata({ ref: 'GetStatistics_200_response_statistics_financials_cash_flow' }),
)

export type GetStatistics200ResponseStatisticsFinancialsCashFlow = v.InferOutput<
  typeof GetStatistics200ResponseStatisticsFinancialsCashFlowSchema
>

export const GetStatistics200ResponseStatisticsFinancialsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fiscal_year_ends: v.pipe(
          v.string(),
          v.description('Refers to the completion of the last 12-month accounting period'),
          v.metadata({ examples: ['2020-09-26'] }),
        ),
        most_recent_quarter: v.pipe(
          v.string(),
          v.description(
            'The most recent quarter (MRQ) refers to the fiscal quarter that most recently ended',
          ),
          v.metadata({ examples: ['2021-06-26'] }),
        ),
        gross_margin: v.pipe(
          v.number(),
          v.description(
            "The portion of a company's revenue left over after direct costs are subtracted",
          ),
          v.metadata({ examples: [46.57807] }),
        ),
        profit_margin: v.pipe(
          v.number(),
          v.description(
            'Refers to gross profit margin. Calculated by dividing net income by sales revenue',
          ),
          v.metadata({ examples: [0.25004] }),
        ),
        operating_margin: v.pipe(
          v.number(),
          v.description('Operating margin is calculated by dividing operating income by net sales'),
          v.metadata({ examples: [0.28788] }),
        ),
        return_on_assets_ttm: v.pipe(
          v.number(),
          v.description(
            'Return on assets (ROA) is calculated by dividing net income by total assets',
          ),
          v.metadata({ examples: [0.19302] }),
        ),
        return_on_equity_ttm: v.pipe(
          v.number(),
          v.description(
            "Return on equity (ROE) is calculated by dividing net income by average shareholders' equity",
          ),
          v.metadata({ examples: [1.27125] }),
        ),
        income_statement: GetStatistics200ResponseStatisticsFinancialsIncomeStatementSchema,
        balance_sheet: GetStatistics200ResponseStatisticsFinancialsBalanceSheetSchema,
        cash_flow: GetStatistics200ResponseStatisticsFinancialsCashFlowSchema,
      }),
    ),
    v.description('Financial information of the company'),
  ),
  v.metadata({ ref: 'GetStatistics_200_response_statistics_financials' }),
)

export type GetStatistics200ResponseStatisticsFinancials = v.InferOutput<
  typeof GetStatistics200ResponseStatisticsFinancialsSchema
>

export const GetStatistics200ResponseStatisticsStockStatisticsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        shares_outstanding: v.pipe(
          v.number(),
          v.description('Refers for the shares outstanding currently held by all its shareholders'),
          v.metadata({ examples: [16530199552] }),
        ),
        float_shares: v.pipe(
          v.number(),
          v.description(
            'Refers to floating stock is the number of public shares a company has available for trading on the open market',
          ),
          v.metadata({ examples: [16513305231] }),
        ),
        avg_10_volume: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Refers to the average 10 days volume'),
          v.metadata({ examples: [72804757] }),
        ),
        avg_90_volume: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Refers to the average 90 days volume'),
          v.metadata({ examples: [77013078] }),
        ),
        shares_short: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Refers to the number of shares that have been shorted'),
          v.metadata({ examples: [93105968] }),
        ),
        short_ratio: v.pipe(
          v.number(),
          v.description('Refers to short ratio measure'),
          v.metadata({ examples: [1.19] }),
        ),
        short_percent_of_shares_outstanding: v.pipe(
          v.number(),
          v.description(
            'Refers to the number of shorted shares divided by the number of shares outstanding',
          ),
          v.metadata({ examples: [0.0056] }),
        ),
        percent_held_by_insiders: v.pipe(
          v.number(),
          v.description('Refers to the percentage of shares held by the company insiders'),
          v.metadata({ examples: [0.00071000005] }),
        ),
        percent_held_by_institutions: v.pipe(
          v.number(),
          v.description('Refers to the percentage of shares held by the institutions'),
          v.metadata({ examples: [0.58474] }),
        ),
      }),
    ),
    v.description('Stock statistics of the company'),
  ),
  v.metadata({ ref: 'GetStatistics_200_response_statistics_stock_statistics' }),
)

export type GetStatistics200ResponseStatisticsStockStatistics = v.InferOutput<
  typeof GetStatistics200ResponseStatisticsStockStatisticsSchema
>

export const GetStatistics200ResponseStatisticsStockPriceSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fifty_two_week_low: v.pipe(
          v.number(),
          v.description('Refers to the lowest price at which stock traded during a year'),
          v.metadata({ examples: [103.1] }),
        ),
        fifty_two_week_high: v.pipe(
          v.number(),
          v.description('Refers to the highest price at which stock traded during a year'),
          v.metadata({ examples: [157.26] }),
        ),
        fifty_two_week_change: v.pipe(
          v.number(),
          v.description('Refers to the change between lowest and highest prices during a year'),
          v.metadata({ examples: [0.375625] }),
        ),
        beta: v.pipe(
          v.number(),
          v.description(
            'Refers to beta measure relative to the primary benchmark (index) of the country',
          ),
          v.metadata({ examples: [1.201965] }),
        ),
        day_50_ma: v.pipe(
          v.number(),
          v.description('Refers to the 50-day simple moving average'),
          v.metadata({ examples: [148.96686] }),
        ),
        day_200_ma: v.pipe(
          v.number(),
          v.description('Refers to the 200-day simple moving average'),
          v.metadata({ examples: [134.42506] }),
        ),
      }),
    ),
    v.description('Stock price summary of the company'),
  ),
  v.metadata({ ref: 'GetStatistics_200_response_statistics_stock_price_summary' }),
)

export type GetStatistics200ResponseStatisticsStockPriceSummary = v.InferOutput<
  typeof GetStatistics200ResponseStatisticsStockPriceSummarySchema
>

export const GetStatistics200ResponseStatisticsDividendsAndSplitsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        forward_annual_dividend_rate: v.pipe(
          v.number(),
          v.description(
            'Refers to the forward dividend yield estimation in the currency of instrument',
          ),
          v.metadata({ examples: [0.88] }),
        ),
        forward_annual_dividend_yield: v.pipe(
          v.number(),
          v.description('Refers to the forward dividend yield percentage relative to stock price'),
          v.metadata({ examples: [0.0057] }),
        ),
        trailing_annual_dividend_rate: v.pipe(
          v.number(),
          v.description(
            'Refers to the trailing dividend yield rate in the currency of instrument over the last 12 months',
          ),
          v.metadata({ examples: [0.835] }),
        ),
        trailing_annual_dividend_yield: v.pipe(
          v.number(),
          v.description('Refers to the trailing dividend yield percentage relative to stock price'),
          v.metadata({ examples: [0.0053832764] }),
        ),
        '5_year_average_dividend_yield': v.pipe(
          v.number(),
          v.description('Refers to the average 5 years dividend yield'),
          v.metadata({ examples: [1.27] }),
        ),
        payout_ratio: v.pipe(
          v.number(),
          v.description(
            'Refers to payout ratio, showing the proportion of earnings a company pays its shareholders in the form of dividends',
          ),
          v.metadata({ examples: [0.16309999] }),
        ),
        dividend_frequency: v.pipe(
          v.string(),
          v.description('Refers to how often a stock or fund pays dividends'),
          v.metadata({ examples: ['Quarterly'] }),
        ),
        dividend_date: v.pipe(
          v.string(),
          v.description('Refers to the last dividend payout date'),
          v.metadata({ examples: ['2021-08-12'] }),
        ),
        ex_dividend_date: v.pipe(
          v.string(),
          v.description('Refers to the last ex-dividend payout date'),
          v.metadata({ examples: ['2021-08-06'] }),
        ),
        last_split_factor: v.pipe(
          v.string(),
          v.description('Specification of the last split event'),
          v.metadata({ examples: ['4-for-1 split'] }),
        ),
        last_split_date: v.pipe(
          v.string(),
          v.description('Refers for the last split date'),
          v.metadata({ examples: ['2020-08-31'] }),
        ),
      }),
    ),
    v.description('Dividends and splits information of the company'),
  ),
  v.metadata({ ref: 'GetStatistics_200_response_statistics_dividends_and_splits' }),
)

export type GetStatistics200ResponseStatisticsDividendsAndSplits = v.InferOutput<
  typeof GetStatistics200ResponseStatisticsDividendsAndSplitsSchema
>

export const GetStatistics200ResponseStatisticsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        valuations_metrics: GetStatistics200ResponseStatisticsValuationsMetricsSchema,
        financials: GetStatistics200ResponseStatisticsFinancialsSchema,
        stock_statistics: GetStatistics200ResponseStatisticsStockStatisticsSchema,
        stock_price_summary: GetStatistics200ResponseStatisticsStockPriceSummarySchema,
        dividends_and_splits: GetStatistics200ResponseStatisticsDividendsAndSplitsSchema,
      }),
    ),
    v.description('Statistics of the company'),
  ),
  v.metadata({ ref: 'GetStatistics_200_response_statistics' }),
)

export type GetStatistics200ResponseStatistics = v.InferOutput<
  typeof GetStatistics200ResponseStatisticsSchema
>

export const GetStatistics200ResponseSchema = v.pipe(
  v.object({
    meta: GetStatistics200ResponseMetaSchema,
    statistics: GetStatistics200ResponseStatisticsSchema,
  }),
  v.metadata({ ref: 'GetStatistics_200_response' }),
)

export type GetStatistics200Response = v.InferOutput<typeof GetStatistics200ResponseSchema>

export const GetTimeSeriesStdDev200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['STDDEV - Standard Deviation'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The time period used for calculation in the indicator'),
        v.metadata({ examples: [9] }),
      ),
      sd: v.pipe(
        v.number(),
        v.description('The standard deviation applied in the calculation'),
        v.metadata({ examples: [2] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesStdDev_200_response_meta_indicator' }),
)

export type GetTimeSeriesStdDev200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesStdDev200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesStdDev200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesStdDev200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesStdDev_200_response_meta' }),
)

export type GetTimeSeriesStdDev200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesStdDev200ResponseMetaSchema
>

export const GetTimeSeriesStdDev200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    stddev: v.pipe(
      v.string(),
      v.description('Standard Deviation value'),
      v.metadata({ examples: ['0.86613'] }),
    ),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesStdDev_200_response_values_inner' }),
)

export type GetTimeSeriesStdDev200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesStdDev200ResponseValuesInnerSchema
>

export const GetTimeSeriesStdDev200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesStdDev200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesStdDev200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesStdDev_200_response' }),
)

export type GetTimeSeriesStdDev200Response = v.InferOutput<
  typeof GetTimeSeriesStdDev200ResponseSchema
>

export const GetTimeSeriesStoch200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['STOCH - Stochastic Oscillator'] }),
      ),
      fast_k_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The time period for the fast %K line in the Stochastic Oscillator'),
        v.metadata({ examples: [14] }),
      ),
      slow_k_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The time period for the slow %K line in the Stochastic Oscillator'),
        v.metadata({ examples: [1] }),
      ),
      slow_d_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The time period for the slow %D line in the Stochastic Oscillator'),
        v.metadata({ examples: [3] }),
      ),
      slow_kma_type: v.pipe(
        v.string(),
        v.description('The type of slow %K Moving Average used'),
        v.metadata({ examples: ['SMA'] }),
      ),
      slow_dma_type: v.pipe(
        v.string(),
        v.description('The type of slow Displaced Moving Average used'),
        v.metadata({ examples: ['SMA'] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesStoch_200_response_meta_indicator' }),
)

export type GetTimeSeriesStoch200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesStoch200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesStoch200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesStoch200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesStoch_200_response_meta' }),
)

export type GetTimeSeriesStoch200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesStoch200ResponseMetaSchema
>

export const GetTimeSeriesStoch200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    slow_k: v.pipe(
      v.string(),
      v.description('slow_k value'),
      v.metadata({ examples: ['11.35168'] }),
    ),
    slow_d: v.pipe(v.string(), v.description('slow_d value'), v.metadata({ examples: ['7.5293'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesStoch_200_response_values_inner' }),
)

export type GetTimeSeriesStoch200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesStoch200ResponseValuesInnerSchema
>

export const GetTimeSeriesStoch200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesStoch200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesStoch200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesStoch_200_response' }),
)

export type GetTimeSeriesStoch200Response = v.InferOutput<
  typeof GetTimeSeriesStoch200ResponseSchema
>

export const GetTimeSeriesStochF200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['STOCHF - Stochastic Fast'] }),
      ),
      fast_k_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The fast_k period used for calculation in the indicator'),
        v.metadata({ examples: [14] }),
      ),
      fast_d_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The fast_d period used for calculation in the indicator'),
        v.metadata({ examples: [3] }),
      ),
      fast_dma_type: v.pipe(
        v.string(),
        v.description('The type of fast Displaced Moving Average used'),
        v.metadata({ examples: ['SMA'] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesStochF_200_response_meta_indicator' }),
)

export type GetTimeSeriesStochF200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesStochF200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesStochF200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesStochF200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesStochF_200_response_meta' }),
)

export type GetTimeSeriesStochF200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesStochF200ResponseMetaSchema
>

export const GetTimeSeriesStochF200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    fast_k: v.pipe(
      v.string(),
      v.description('fast_k value'),
      v.metadata({ examples: ['11.35168'] }),
    ),
    fast_d: v.pipe(v.string(), v.description('fast_d value'), v.metadata({ examples: ['7.5293'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesStochF_200_response_values_inner' }),
)

export type GetTimeSeriesStochF200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesStochF200ResponseValuesInnerSchema
>

export const GetTimeSeriesStochF200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesStochF200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesStochF200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesStochF_200_response' }),
)

export type GetTimeSeriesStochF200Response = v.InferOutput<
  typeof GetTimeSeriesStochF200ResponseSchema
>

export const GetTimeSeriesStochRsi200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['STOCHRSI - Stochastic RSI'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
      rsi_length: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Length of period for calculating the RSI component'),
        v.metadata({ examples: [14] }),
      ),
      stoch_length: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Period length for computing the stochastic oscillator of the RSI'),
        v.metadata({ examples: [14] }),
      ),
      k_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Period for smoothing the %K line'),
        v.metadata({ examples: [3] }),
      ),
      d_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Period for smoothing the %D line, which is a moving average of %K'),
        v.metadata({ examples: [3] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesStochRsi_200_response_meta_indicator' }),
)

export type GetTimeSeriesStochRsi200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesStochRsi200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesStochRsi200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesStochRsi200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesStochRsi_200_response_meta' }),
)

export type GetTimeSeriesStochRsi200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesStochRsi200ResponseMetaSchema
>

export const GetTimeSeriesStochRsi200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    k: v.pipe(v.string(), v.description('K value'), v.metadata({ examples: ['100.0'] })),
    d: v.pipe(v.string(), v.description('D value'), v.metadata({ examples: ['33.33333'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesStochRsi_200_response_values_inner' }),
)

export type GetTimeSeriesStochRsi200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesStochRsi200ResponseValuesInnerSchema
>

export const GetTimeSeriesStochRsi200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesStochRsi200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesStochRsi200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesStochRsi_200_response' }),
)

export type GetTimeSeriesStochRsi200Response = v.InferOutput<
  typeof GetTimeSeriesStochRsi200ResponseSchema
>

export const GetStocks200ResponseSchema = v.pipe(
  v.object({
    count: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Count'),
      v.metadata({ examples: [100] }),
    ),
    data: v.pipe(v.array(StocksResponseItemSchema), v.description('List of stock instruments')),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetStocks_200_response' }),
)

export type GetStocks200Response = v.InferOutput<typeof GetStocks200ResponseSchema>

export const GetTimeSeriesSub200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['SUB - Arithmetic Subtraction'] }),
      ),
      series_type_1: v.pipe(
        v.string(),
        v.description('First price data type on which technical indicator is calculated'),
        v.metadata({ examples: ['open'] }),
      ),
      series_type_2: v.pipe(
        v.string(),
        v.description('Second price data type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesSub_200_response_meta_indicator' }),
)

export type GetTimeSeriesSub200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesSub200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesSub200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesSub200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesSub_200_response_meta' }),
)

export type GetTimeSeriesSub200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesSub200ResponseMetaSchema
>

export const GetTimeSeriesSub200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    sub: v.pipe(v.string(), v.description('SUB value'), v.metadata({ examples: ['0.404'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesSub_200_response_values_inner' }),
)

export type GetTimeSeriesSub200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesSub200ResponseValuesInnerSchema
>

export const GetTimeSeriesSub200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesSub200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesSub200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesSub_200_response' }),
)

export type GetTimeSeriesSub200Response = v.InferOutput<typeof GetTimeSeriesSub200ResponseSchema>

export const GetTimeSeriesSum200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['SUM - Summation'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The time period used for calculation in the indicator'),
        v.metadata({ examples: [9] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesSum_200_response_meta_indicator' }),
)

export type GetTimeSeriesSum200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesSum200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesSum200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesSum200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesSum_200_response_meta' }),
)

export type GetTimeSeriesSum200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesSum200ResponseMetaSchema
>

export const GetTimeSeriesSum200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    sum: v.pipe(v.string(), v.description('Sum value'), v.metadata({ examples: ['1812.70842'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesSum_200_response_values_inner' }),
)

export type GetTimeSeriesSum200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesSum200ResponseValuesInnerSchema
>

export const GetTimeSeriesSum200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesSum200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesSum200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesSum_200_response' }),
)

export type GetTimeSeriesSum200Response = v.InferOutput<typeof GetTimeSeriesSum200ResponseSchema>

export const GetTimeSeriesSuperTrend200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['SUPERTREND - SuperTrend Indicator'] }),
      ),
      period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The period used for calculation in the indicator'),
        v.metadata({ examples: [10] }),
      ),
      multiplier: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description("The factor used to adjust the indicator's sensitivity"),
        v.metadata({ examples: [3] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesSuperTrend_200_response_meta_indicator' }),
)

export type GetTimeSeriesSuperTrend200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesSuperTrend200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesSuperTrend200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesSuperTrend200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesSuperTrend_200_response_meta' }),
)

export type GetTimeSeriesSuperTrend200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesSuperTrend200ResponseMetaSchema
>

export const GetTimeSeriesSuperTrend200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    supertrend: v.pipe(
      v.string(),
      v.description('SuperTrend value'),
      v.metadata({ examples: ['201.56432'] }),
    ),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesSuperTrend_200_response_values_inner' }),
)

export type GetTimeSeriesSuperTrend200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesSuperTrend200ResponseValuesInnerSchema
>

export const GetTimeSeriesSuperTrend200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesSuperTrend200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesSuperTrend200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesSuperTrend_200_response' }),
)

export type GetTimeSeriesSuperTrend200Response = v.InferOutput<
  typeof GetTimeSeriesSuperTrend200ResponseSchema
>

export const GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({
          examples: ['SUPERTREND_HEIKINASHICANDLES - SuperTrendHeikinAshiCandles Indicator'],
        }),
      ),
      period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The period used for calculation in the indicator'),
        v.metadata({ examples: [10] }),
      ),
      multiplier: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The multiplier used for calculation in the indicator'),
        v.metadata({ examples: [3] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesSuperTrendHeikinAshiCandles_200_response_meta_indicator' }),
)

export type GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(
        v.object({
          indicator: GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseMetaIndicatorSchema,
        }),
      ),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesSuperTrendHeikinAshiCandles_200_response_meta' }),
)

export type GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseMetaSchema
>

export const GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    supertrend: v.pipe(
      v.string(),
      v.description('SuperTrend value'),
      v.metadata({ examples: ['201.66713'] }),
    ),
    heikinhighs: v.pipe(
      v.string(),
      v.description('Heikin-Ashi high values'),
      v.metadata({ examples: ['201.25599'] }),
    ),
    heikinopens: v.pipe(
      v.string(),
      v.description('Heikin-Ashi open values'),
      v.metadata({ examples: ['200.9825'] }),
    ),
    heikincloses: v.pipe(
      v.string(),
      v.description('Heikin-Ashi close values'),
      v.metadata({ examples: ['201.02449'] }),
    ),
    heikinlows: v.pipe(
      v.string(),
      v.description('Heikin-Ashi low values'),
      v.metadata({ examples: ['200.85199'] }),
    ),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesSuperTrendHeikinAshiCandles_200_response_values_inner' }),
)

export type GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseValuesInnerSchema
>

export const GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesSuperTrendHeikinAshiCandles_200_response' }),
)

export type GetTimeSeriesSuperTrendHeikinAshiCandles200Response = v.InferOutput<
  typeof GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseSchema
>

export const GetSymbolSearch200ResponseSchema = v.pipe(
  v.object({
    data: v.pipe(
      v.array(SymbolSearchResponseItemSchema),
      v.description('List of symbols matching the search criteria'),
    ),
    status: v.pipe(
      v.string(),
      v.description('Status of the response'),
      v.metadata({ examples: ['ok'] }),
    ),
  }),
  v.metadata({ ref: 'GetSymbolSearch_200_response' }),
)

export type GetSymbolSearch200Response = v.InferOutput<typeof GetSymbolSearch200ResponseSchema>

export const GetTimeSeriesT3ma200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['T3MA - Triple Exponential Moving Average'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The time period used for calculation in the indicator'),
        v.metadata({ examples: [9] }),
      ),
      v_factor: v.pipe(
        v.number(),
        v.description("The factor used to adjust the indicator's volatility"),
        v.metadata({ examples: [0.7] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesT3ma_200_response_meta_indicator' }),
)

export type GetTimeSeriesT3ma200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesT3ma200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesT3ma200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesT3ma200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesT3ma_200_response_meta' }),
)

export type GetTimeSeriesT3ma200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesT3ma200ResponseMetaSchema
>

export const GetTimeSeriesT3ma200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    t3ma: v.pipe(v.string(), v.description('T3MA value'), v.metadata({ examples: ['201.56277'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesT3ma_200_response_values_inner' }),
)

export type GetTimeSeriesT3ma200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesT3ma200ResponseValuesInnerSchema
>

export const GetTimeSeriesT3ma200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesT3ma200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesT3ma200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesT3ma_200_response' }),
)

export type GetTimeSeriesT3ma200Response = v.InferOutput<typeof GetTimeSeriesT3ma200ResponseSchema>

export const GetTaxInfo200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.object({
      symbol: v.pipe(
        v.string(),
        v.description('The ticker symbol of an instrument for which data was requested'),
        v.metadata({ examples: ['SKYQ'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The instrument name'),
        v.metadata({ examples: ['Sky Quarry Inc.'] }),
      ),
      exchange: v.pipe(
        v.string(),
        v.description('The exchange name where the instrument is traded'),
        v.metadata({ examples: ['NASDAQ'] }),
      ),
      mic_code: v.pipe(
        v.string(),
        v.description(
          'The Market Identifier Code (MIC) of the exchange where the instrument is traded',
        ),
        v.metadata({ examples: ['XNCM'] }),
      ),
      country: v.pipe(
        v.string(),
        v.description('The instrument country name'),
        v.metadata({ examples: ['United States'] }),
      ),
    }),
    v.description('Metadata about the requested instrument'),
  ),
  v.metadata({ ref: 'GetTaxInfo_200_response_meta' }),
)

export type GetTaxInfo200ResponseMeta = v.InferOutput<typeof GetTaxInfo200ResponseMetaSchema>

export const GetTaxInfo200ResponseDataSchema = v.pipe(
  v.pipe(
    v.object({
      tax_indicator: v.pipe(
        v.string(),
        v.description(
          'The instrument tax indicator, can be `null`, `us_1446f`, `spanish_ftt`, `uk_stamp_duty`, `hk_stamp_duty`, `french_ftt` or `italian_ftt`',
        ),
        v.metadata({ examples: ['us_1446f'] }),
      ),
    }),
    v.description('Tax information data containing the tax indicator for the requested instrument'),
  ),
  v.metadata({ ref: 'GetTaxInfo_200_response_data' }),
)

export type GetTaxInfo200ResponseData = v.InferOutput<typeof GetTaxInfo200ResponseDataSchema>

export const GetTaxInfo200ResponseSchema = v.pipe(
  v.object({
    meta: GetTaxInfo200ResponseMetaSchema,
    data: GetTaxInfo200ResponseDataSchema,
    status: v.pipe(
      v.string(),
      v.description('The status of the request, e.g., `ok`, `error`'),
      v.metadata({ examples: ['ok'] }),
    ),
  }),
  v.metadata({ ref: 'GetTaxInfo_200_response' }),
)

export type GetTaxInfo200Response = v.InferOutput<typeof GetTaxInfo200ResponseSchema>

export const GetTechnicalIndicators200ResponseDataValueSchema = v.pipe(
  v.object({
    enable: v.pipe(
      v.boolean(),
      v.description(
        'If the indicator is tested, approved and is recommended for use returns <code>true</code>, otherwise returns <code>false</code>',
      ),
      v.metadata({ examples: [true] }),
    ),
    full_name: v.pipe(
      v.string(),
      v.description('Full indicator name'),
      v.metadata({ examples: ['Moving Average Convergence Divergence'] }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Brief description of the indicator'),
      v.metadata({ examples: ['Moving Average Convergence Divergence(MACD) is ...'] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('Group to which indicator belongs to'),
      v.metadata({ examples: ['Momentum Indicators'] }),
    ),
    overlay: v.pipe(
      v.boolean(),
      v.description(
        'If indicator should be plotted over price bars returns <code>true</code>, otherwise returns <code>false</code>',
      ),
      v.metadata({ examples: [false] }),
    ),
    output_values: v.optional(TechnicalIndicatorsResponseMacdOutputValuesSchema),
    parameters: v.optional(TechnicalIndicatorsResponseMacdParametersSchema),
    tinting: v.optional(TechnicalIndicatorsResponseMacdTintingSchema),
  }),
  v.metadata({ ref: 'GetTechnicalIndicators_200_response_data_value' }),
)

export type GetTechnicalIndicators200ResponseDataValue = v.InferOutput<
  typeof GetTechnicalIndicators200ResponseDataValueSchema
>

export const GetTechnicalIndicators200ResponseSchema = v.pipe(
  v.object({
    data: v.pipe(
      v.record(v.string(), GetTechnicalIndicators200ResponseDataValueSchema),
      v.description('Map of technical indicators available at Twelve Data API'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTechnicalIndicators_200_response' }),
)

export type GetTechnicalIndicators200Response = v.InferOutput<
  typeof GetTechnicalIndicators200ResponseSchema
>

export const GetTimeSeriesTema200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['TEMA - Triple Exponential Moving Average'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The time period used for calculation in the indicator'),
        v.metadata({ examples: [9] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesTema_200_response_meta_indicator' }),
)

export type GetTimeSeriesTema200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesTema200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesTema200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesTema200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesTema_200_response_meta' }),
)

export type GetTimeSeriesTema200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesTema200ResponseMetaSchema
>

export const GetTimeSeriesTema200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    tema: v.pipe(v.string(), v.description('TEMA value'), v.metadata({ examples: ['200.83136'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesTema_200_response_values_inner' }),
)

export type GetTimeSeriesTema200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesTema200ResponseValuesInnerSchema
>

export const GetTimeSeriesTema200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesTema200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesTema200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesTema_200_response' }),
)

export type GetTimeSeriesTema200Response = v.InferOutput<typeof GetTimeSeriesTema200ResponseSchema>

export const GetTimeSeries200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.object({
      symbol: v.pipe(
        v.string(),
        v.description('The ticker symbol of an instrument for which data was requested.'),
        v.metadata({ examples: ['AAPL'] }),
      ),
      interval: v.pipe(
        v.string(),
        v.description('The time gap between consecutive data points.'),
        v.metadata({ examples: ['1min'] }),
      ),
      currency: v.optional(
        v.pipe(
          v.string(),
          v.description('The currency of a traded instrument.'),
          v.metadata({ examples: ['USD'] }),
        ),
      ),
      exchange_timezone: v.optional(
        v.pipe(
          v.string(),
          v.description('The timezone of the exchange where the instrument is traded.'),
          v.metadata({ examples: ['America/New_York'] }),
        ),
      ),
      exchange: v.optional(
        v.pipe(
          v.string(),
          v.description('The exchange name where the instrument is traded.'),
          v.metadata({ examples: ['NASDAQ'] }),
        ),
      ),
      mic_code: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The Market Identifier Code (MIC) of the exchange where the instrument is traded.',
          ),
          v.metadata({ examples: ['XNAS'] }),
        ),
      ),
      type: v.pipe(
        v.string(),
        v.description('The asset class to which the instrument belongs.'),
        v.metadata({ examples: ['Common Stock'] }),
      ),
    }),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeries_200_response_meta' }),
)

export type GetTimeSeries200ResponseMeta = v.InferOutput<typeof GetTimeSeries200ResponseMetaSchema>

export const GetTimeSeries200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeries200ResponseMetaSchema,
    values: v.pipe(v.array(TimeSeriesItemSchema), v.description('List of time series data points')),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeries_200_response' }),
)

export type GetTimeSeries200Response = v.InferOutput<typeof GetTimeSeries200ResponseSchema>

export const GetTimeSeriesCross200ResponseSchema = v.pipe(
  v.object({
    meta: CrossMetaSchema,
    values: v.pipe(
      v.array(TimeSeriesCrossItemSchema),
      v.description('Array of time series data points'),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesCross_200_response' }),
)

export type GetTimeSeriesCross200Response = v.InferOutput<
  typeof GetTimeSeriesCross200ResponseSchema
>

export const GetTimeSeriesTRange200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['TRANGE - True Range'] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesTRange_200_response_meta_indicator' }),
)

export type GetTimeSeriesTRange200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesTRange200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesTRange200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesTRange200ResponseMetaIndicatorSchema })),
    ]),
    v.description('json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesTRange_200_response_meta' }),
)

export type GetTimeSeriesTRange200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesTRange200ResponseMetaSchema
>

export const GetTimeSeriesTRange200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    trange: v.pipe(v.string(), v.description('trange value'), v.metadata({ examples: ['0.404'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesTRange_200_response_values_inner' }),
)

export type GetTimeSeriesTRange200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesTRange200ResponseValuesInnerSchema
>

export const GetTimeSeriesTRange200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesTRange200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesTRange200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesTRange_200_response' }),
)

export type GetTimeSeriesTRange200Response = v.InferOutput<
  typeof GetTimeSeriesTRange200ResponseSchema
>

export const GetTimeSeriesTrima200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['TRIMA - Triangular Moving Average'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The time period used for calculation in the indicator'),
        v.metadata({ examples: [9] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesTrima_200_response_meta_indicator' }),
)

export type GetTimeSeriesTrima200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesTrima200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesTrima200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesTrima200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesTrima_200_response_meta' }),
)

export type GetTimeSeriesTrima200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesTrima200ResponseMetaSchema
>

export const GetTimeSeriesTrima200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    trima: v.pipe(
      v.string(),
      v.description('TRIMA value'),
      v.metadata({ examples: ['201.36415'] }),
    ),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesTrima_200_response_values_inner' }),
)

export type GetTimeSeriesTrima200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesTrima200ResponseValuesInnerSchema
>

export const GetTimeSeriesTrima200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesTrima200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesTrima200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesTrima_200_response' }),
)

export type GetTimeSeriesTrima200Response = v.InferOutput<
  typeof GetTimeSeriesTrima200ResponseSchema
>

export const GetTimeSeriesTsf200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['TSF - Time Series Forecast'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The time period used for calculation in the indicator'),
        v.metadata({ examples: [9] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesTsf_200_response_meta_indicator' }),
)

export type GetTimeSeriesTsf200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesTsf200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesTsf200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesTsf200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesTsf_200_response_meta' }),
)

export type GetTimeSeriesTsf200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesTsf200ResponseMetaSchema
>

export const GetTimeSeriesTsf200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    tsf: v.pipe(v.string(), v.description('TSF value'), v.metadata({ examples: ['200.63858'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesTsf_200_response_values_inner' }),
)

export type GetTimeSeriesTsf200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesTsf200ResponseValuesInnerSchema
>

export const GetTimeSeriesTsf200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesTsf200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesTsf200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesTsf_200_response' }),
)

export type GetTimeSeriesTsf200Response = v.InferOutput<typeof GetTimeSeriesTsf200ResponseSchema>

export const GetTimeSeriesTypPrice200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['TYPPRICE - Typical Price'] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesTypPrice_200_response_meta_indicator' }),
)

export type GetTimeSeriesTypPrice200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesTypPrice200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesTypPrice200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesTypPrice200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesTypPrice_200_response_meta' }),
)

export type GetTimeSeriesTypPrice200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesTypPrice200ResponseMetaSchema
>

export const GetTimeSeriesTypPrice200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    typprice: v.pipe(
      v.string(),
      v.description('typprice value'),
      v.metadata({ examples: ['201.05266'] }),
    ),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesTypPrice_200_response_values_inner' }),
)

export type GetTimeSeriesTypPrice200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesTypPrice200ResponseValuesInnerSchema
>

export const GetTimeSeriesTypPrice200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesTypPrice200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesTypPrice200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesTypPrice_200_response' }),
)

export type GetTimeSeriesTypPrice200Response = v.InferOutput<
  typeof GetTimeSeriesTypPrice200ResponseSchema
>

export const GetTimeSeriesUltOsc200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['ULTOSC - Ultimate Oscillator'] }),
      ),
      time_period_1: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The first time period used for calculation in the indicator'),
        v.metadata({ examples: [7] }),
      ),
      time_period_2: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The second time period used for calculation in the indicator'),
        v.metadata({ examples: [14] }),
      ),
      time_period_3: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The third time period used for calculation in the indicator'),
        v.metadata({ examples: [28] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesUltOsc_200_response_meta_indicator' }),
)

export type GetTimeSeriesUltOsc200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesUltOsc200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesUltOsc200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesUltOsc200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesUltOsc_200_response_meta' }),
)

export type GetTimeSeriesUltOsc200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesUltOsc200ResponseMetaSchema
>

export const GetTimeSeriesUltOsc200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    ultosc: v.pipe(
      v.string(),
      v.description('Ultimate Oscillator value'),
      v.metadata({ examples: ['25.17927'] }),
    ),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesUltOsc_200_response_values_inner' }),
)

export type GetTimeSeriesUltOsc200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesUltOsc200ResponseValuesInnerSchema
>

export const GetTimeSeriesUltOsc200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesUltOsc200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesUltOsc200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesUltOsc_200_response' }),
)

export type GetTimeSeriesUltOsc200Response = v.InferOutput<
  typeof GetTimeSeriesUltOsc200ResponseSchema
>

export const GetTimeSeriesVar200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['VAR - Variance'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The time period used for calculation in the indicator'),
        v.metadata({ examples: [9] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesVar_200_response_meta_indicator' }),
)

export type GetTimeSeriesVar200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesVar200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesVar200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesVar200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesVar_200_response_meta' }),
)

export type GetTimeSeriesVar200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesVar200ResponseMetaSchema
>

export const GetTimeSeriesVar200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    var: v.pipe(v.string(), v.description('VAR value'), v.metadata({ examples: ['0.18755'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesVar_200_response_values_inner' }),
)

export type GetTimeSeriesVar200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesVar200ResponseValuesInnerSchema
>

export const GetTimeSeriesVar200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesVar200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesVar200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesVar_200_response' }),
)

export type GetTimeSeriesVar200Response = v.InferOutput<typeof GetTimeSeriesVar200ResponseSchema>

export const GetTimeSeriesVwap200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['VWAP - Volume Weighted Average Price'] }),
      ),
      sd_time_period: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Standard deviation time period'),
        ),
      ),
      sd: v.optional(v.pipe(v.number(), v.description('Standard deviation value'))),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesVwap_200_response_meta_indicator' }),
)

export type GetTimeSeriesVwap200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesVwap200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesVwap200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesVwap200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesVwap_200_response_meta' }),
)

export type GetTimeSeriesVwap200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesVwap200ResponseMetaSchema
>

export const GetTimeSeriesVwap200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    vwap_lower: v.optional(
      v.pipe(
        v.string(),
        v.description('VWAP lower value'),
        v.metadata({ examples: ['201.05266'] }),
      ),
    ),
    vwap: v.pipe(v.string(), v.description('VWAP value'), v.metadata({ examples: ['201.05266'] })),
    vwap_upper: v.optional(
      v.pipe(
        v.string(),
        v.description('VWAP upper value'),
        v.metadata({ examples: ['201.05266'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesVwap_200_response_values_inner' }),
)

export type GetTimeSeriesVwap200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesVwap200ResponseValuesInnerSchema
>

export const GetTimeSeriesVwap200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesVwap200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesVwap200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesVwap_200_response' }),
)

export type GetTimeSeriesVwap200Response = v.InferOutput<typeof GetTimeSeriesVwap200ResponseSchema>

export const GetTimeSeriesWclPrice200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['WCLPRICE - Weighted Close Price'] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesWclPrice_200_response_meta_indicator' }),
)

export type GetTimeSeriesWclPrice200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesWclPrice200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesWclPrice200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesWclPrice200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesWclPrice_200_response_meta' }),
)

export type GetTimeSeriesWclPrice200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesWclPrice200ResponseMetaSchema
>

export const GetTimeSeriesWclPrice200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    wclprice: v.pipe(
      v.string(),
      v.description('wclprice value'),
      v.metadata({ examples: ['201.052'] }),
    ),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesWclPrice_200_response_values_inner' }),
)

export type GetTimeSeriesWclPrice200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesWclPrice200ResponseValuesInnerSchema
>

export const GetTimeSeriesWclPrice200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesWclPrice200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesWclPrice200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesWclPrice_200_response' }),
)

export type GetTimeSeriesWclPrice200Response = v.InferOutput<
  typeof GetTimeSeriesWclPrice200ResponseSchema
>

export const GetTimeSeriesWillR200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['WILLR - Williams %R'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The time period used for calculation in the indicator'),
        v.metadata({ examples: [9] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesWillR_200_response_meta_indicator' }),
)

export type GetTimeSeriesWillR200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesWillR200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesWillR200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesWillR200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesWillR_200_response_meta' }),
)

export type GetTimeSeriesWillR200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesWillR200ResponseMetaSchema
>

export const GetTimeSeriesWillR200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    willr: v.pipe(
      v.string(),
      v.description('Williams %R value'),
      v.metadata({ examples: ['-84.8916'] }),
    ),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesWillR_200_response_values_inner' }),
)

export type GetTimeSeriesWillR200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesWillR200ResponseValuesInnerSchema
>

export const GetTimeSeriesWillR200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesWillR200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesWillR200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesWillR_200_response' }),
)

export type GetTimeSeriesWillR200Response = v.InferOutput<
  typeof GetTimeSeriesWillR200ResponseSchema
>

export const GetTimeSeriesWma200ResponseMetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['WMA - Weighted Moving Average'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
      time_period: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The time period used for calculation in the indicator'),
        v.metadata({ examples: [9] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesWma_200_response_meta_indicator' }),
)

export type GetTimeSeriesWma200ResponseMetaIndicator = v.InferOutput<
  typeof GetTimeSeriesWma200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesWma200ResponseMetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: GetTimeSeriesWma200ResponseMetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'GetTimeSeriesWma_200_response_meta' }),
)

export type GetTimeSeriesWma200ResponseMeta = v.InferOutput<
  typeof GetTimeSeriesWma200ResponseMetaSchema
>

export const GetTimeSeriesWma200ResponseValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2019-08-09 15:59:00'] }),
    ),
    wma: v.pipe(v.string(), v.description('WMA value'), v.metadata({ examples: ['201.20579'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'GetTimeSeriesWma_200_response_values_inner' }),
)

export type GetTimeSeriesWma200ResponseValuesInner = v.InferOutput<
  typeof GetTimeSeriesWma200ResponseValuesInnerSchema
>

export const GetTimeSeriesWma200ResponseSchema = v.pipe(
  v.object({
    meta: GetTimeSeriesWma200ResponseMetaSchema,
    values: v.pipe(
      v.array(GetTimeSeriesWma200ResponseValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'GetTimeSeriesWma_200_response' }),
)

export type GetTimeSeriesWma200Response = v.InferOutput<typeof GetTimeSeriesWma200ResponseSchema>

export const InlineObjectSchema = v.pipe(
  v.object({
    data: v.pipe(
      v.array(GetAssetsResponseItemSchema),
      v.description('List of assets with their details'),
    ),
  }),
  v.metadata({ ref: 'inline_object' }),
)

export type InlineObject = v.InferOutput<typeof InlineObjectSchema>

export const InlineObject1Schema = v.pipe(
  v.object({
    count: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Count'),
      v.metadata({ examples: [100] }),
    ),
    data: v.pipe(v.array(IndexSchema), v.description('List of indices')),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'inline_object_1' }),
)

export type InlineObject1 = v.InferOutput<typeof InlineObject1Schema>

export const InlineObject2ExpensesSchema = v.pipe(
  v.partial(v.object({ expense_ratio_gross: v.number(), expense_ratio_net: v.number() })),
  v.metadata({ ref: 'inline_object_2_expenses' }),
)

export type InlineObject2Expenses = v.InferOutput<typeof InlineObject2ExpensesSchema>

export const InlineObject2MinimumsSchema = v.pipe(
  v.partial(
    v.object({
      additional_investment: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      additional_ira_investment: v.object({}),
      initial_investment: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      initial_ira_investment: v.object({}),
    }),
  ),
  v.metadata({ ref: 'inline_object_2_minimums' }),
)

export type InlineObject2Minimums = v.InferOutput<typeof InlineObject2MinimumsSchema>

export const InlineObject2PricingSchema = v.pipe(
  v.partial(
    v.object({
      '12_month_high': v.number(),
      '12_month_low': v.number(),
      last_month: v.number(),
      nav: v.number(),
    }),
  ),
  v.metadata({ ref: 'inline_object_2_pricing' }),
)

export type InlineObject2Pricing = v.InferOutput<typeof InlineObject2PricingSchema>

export const InlineObject2Schema = v.pipe(
  v.partial(
    v.object({
      brokerages: v.array(v.string()),
      expenses: InlineObject2ExpensesSchema,
      minimums: InlineObject2MinimumsSchema,
      pricing: InlineObject2PricingSchema,
    }),
  ),
  v.metadata({ ref: 'inline_object_2' }),
)

export type InlineObject2 = v.InferOutput<typeof InlineObject2Schema>

export const InlineObject3Schema = v.pipe(
  v.partial(
    v.object({
      performance_rating: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      return_rating: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      risk_rating: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'inline_object_3' }),
)

export type InlineObject3 = v.InferOutput<typeof InlineObject3Schema>

export const InlineObject4Schema = v.pipe(
  v.partial(
    v.object({
      corporate_aum: v.number(),
      corporate_esg_pillars: v.record(v.string(), v.number()),
      score: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      sustainable_investment: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'inline_object_4' }),
)

export type InlineObject4 = v.InferOutput<typeof InlineObject4Schema>

export const InlineObject5Schema = v.pipe(
  v.partial(v.object({ calls: v.array(OptionSideSchema), puts: v.array(OptionSideSchema) })),
  v.metadata({ ref: 'inline_object_5' }),
)

export type InlineObject5 = v.InferOutput<typeof InlineObject5Schema>

export const InlineObject6Schema = v.pipe(
  v.partial(v.object({ dates: v.array(v.string()) })),
  v.metadata({ ref: 'inline_object_6' }),
)

export type InlineObject6 = v.InferOutput<typeof InlineObject6Schema>

export const InlineObject7Schema = v.pipe(
  v.object({
    data: v.array(StockExchangeSchema),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'inline_object_7' }),
)

export type InlineObject7 = v.InferOutput<typeof InlineObject7Schema>

export const InlineObject8MetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['ACOS - Arccosine'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['open'] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'inline_object_8_meta_indicator' }),
)

export type InlineObject8MetaIndicator = v.InferOutput<typeof InlineObject8MetaIndicatorSchema>

export const InlineObject8MetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: InlineObject8MetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'inline_object_8_meta' }),
)

export type InlineObject8Meta = v.InferOutput<typeof InlineObject8MetaSchema>

export const InlineObject8ValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2025-05-30 02:08:00'] }),
    ),
    acos: v.pipe(v.string(), v.description('ACOS value'), v.metadata({ examples: ['12.345'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'inline_object_8_values_inner' }),
)

export type InlineObject8ValuesInner = v.InferOutput<typeof InlineObject8ValuesInnerSchema>

export const InlineObject8Schema = v.pipe(
  v.object({
    meta: InlineObject8MetaSchema,
    values: v.pipe(
      v.array(InlineObject8ValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'inline_object_8' }),
)

export type InlineObject8 = v.InferOutput<typeof InlineObject8Schema>

export const InlineObject9MetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['ASIN - Arcsine'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'inline_object_9_meta_indicator' }),
)

export type InlineObject9MetaIndicator = v.InferOutput<typeof InlineObject9MetaIndicatorSchema>

export const InlineObject9MetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: InlineObject9MetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'inline_object_9_meta' }),
)

export type InlineObject9Meta = v.InferOutput<typeof InlineObject9MetaSchema>

export const InlineObject9ValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2025-05-29 16:05:00'] }),
    ),
    asin: v.pipe(v.string(), v.description('ASIN value'), v.metadata({ examples: ['12.345'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'inline_object_9_values_inner' }),
)

export type InlineObject9ValuesInner = v.InferOutput<typeof InlineObject9ValuesInnerSchema>

export const InlineObject9Schema = v.pipe(
  v.object({
    meta: InlineObject9MetaSchema,
    values: v.pipe(
      v.array(InlineObject9ValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'inline_object_9' }),
)

export type InlineObject9 = v.InferOutput<typeof InlineObject9Schema>

export const InlineObject10MetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['ATAN - Arctan'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'inline_object_10_meta_indicator' }),
)

export type InlineObject10MetaIndicator = v.InferOutput<typeof InlineObject10MetaIndicatorSchema>

export const InlineObject10MetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: InlineObject10MetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'inline_object_10_meta' }),
)

export type InlineObject10Meta = v.InferOutput<typeof InlineObject10MetaSchema>

export const InlineObject10ValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2025-05-29 16:52:00'] }),
    ),
    atan: v.pipe(v.string(), v.description('ATAN value'), v.metadata({ examples: ['1.57079'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'inline_object_10_values_inner' }),
)

export type InlineObject10ValuesInner = v.InferOutput<typeof InlineObject10ValuesInnerSchema>

export const InlineObject10Schema = v.pipe(
  v.object({
    meta: InlineObject10MetaSchema,
    values: v.pipe(
      v.array(InlineObject10ValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'inline_object_10' }),
)

export type InlineObject10 = v.InferOutput<typeof InlineObject10Schema>

export const InlineObject11MetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['COS - Cosine'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'inline_object_11_meta_indicator' }),
)

export type InlineObject11MetaIndicator = v.InferOutput<typeof InlineObject11MetaIndicatorSchema>

export const InlineObject11MetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: InlineObject11MetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'inline_object_11_meta' }),
)

export type InlineObject11Meta = v.InferOutput<typeof InlineObject11MetaSchema>

export const InlineObject11ValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2025-05-29 16:55:00'] }),
    ),
    cos: v.pipe(v.string(), v.description('COS value'), v.metadata({ examples: ['-0.25043722'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'inline_object_11_values_inner' }),
)

export type InlineObject11ValuesInner = v.InferOutput<typeof InlineObject11ValuesInnerSchema>

export const InlineObject11Schema = v.pipe(
  v.object({
    meta: InlineObject11MetaSchema,
    values: v.pipe(
      v.array(InlineObject11ValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'inline_object_11' }),
)

export type InlineObject11 = v.InferOutput<typeof InlineObject11Schema>

export const InlineObject12MetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['COSH - Hyperbolic Cosine'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'inline_object_12_meta_indicator' }),
)

export type InlineObject12MetaIndicator = v.InferOutput<typeof InlineObject12MetaIndicatorSchema>

export const InlineObject12MetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: InlineObject12MetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'inline_object_12_meta' }),
)

export type InlineObject12Meta = v.InferOutput<typeof InlineObject12MetaSchema>

export const InlineObject12ValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2025-05-29 17:01:00'] }),
    ),
    cosh: v.pipe(v.string(), v.description('COSH value'), v.metadata({ examples: ['+Inf'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'inline_object_12_values_inner' }),
)

export type InlineObject12ValuesInner = v.InferOutput<typeof InlineObject12ValuesInnerSchema>

export const InlineObject12Schema = v.pipe(
  v.object({
    meta: InlineObject12MetaSchema,
    values: v.pipe(
      v.array(InlineObject12ValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'inline_object_12' }),
)

export type InlineObject12 = v.InferOutput<typeof InlineObject12Schema>

export const InlineObject13MetaIndicatorSchema = v.pipe(
  v.partial(
    v.object({
      ma_type: v.string(),
      max_period: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      min_period: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.string(),
      periods: v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      series_type: v.string(),
    }),
  ),
  v.metadata({ ref: 'inline_object_13_meta_indicator' }),
)

export type InlineObject13MetaIndicator = v.InferOutput<typeof InlineObject13MetaIndicatorSchema>

export const InlineObject13MetaSchema = v.pipe(
  v.intersect([
    TimeSeriesIndicatorMetaSchema,
    v.partial(v.object({ indicator: InlineObject13MetaIndicatorSchema })),
  ]),
  v.metadata({ ref: 'inline_object_13_meta' }),
)

export type InlineObject13Meta = v.InferOutput<typeof InlineObject13MetaSchema>

export const InlineObject13ValuesInnerSchema = v.pipe(
  v.partial(
    v.object({
      open: v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
      high: v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
      low: v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
      close: v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
      volume: v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
      datetime: v.string(),
      mavp: v.string(),
    }),
  ),
  v.metadata({ ref: 'inline_object_13_values_inner' }),
)

export type InlineObject13ValuesInner = v.InferOutput<typeof InlineObject13ValuesInnerSchema>

export const InlineObject13Schema = v.pipe(
  v.partial(
    v.object({ meta: InlineObject13MetaSchema, values: v.array(InlineObject13ValuesInnerSchema) }),
  ),
  v.metadata({ ref: 'inline_object_13' }),
)

export type InlineObject13 = v.InferOutput<typeof InlineObject13Schema>

export const InlineObject14MetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['SIN - Sine'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'inline_object_14_meta_indicator' }),
)

export type InlineObject14MetaIndicator = v.InferOutput<typeof InlineObject14MetaIndicatorSchema>

export const InlineObject14MetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: InlineObject14MetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'inline_object_14_meta' }),
)

export type InlineObject14Meta = v.InferOutput<typeof InlineObject14MetaSchema>

export const InlineObject14ValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2025-05-29 17:05:00'] }),
    ),
    sin: v.pipe(v.string(), v.description('SIN value'), v.metadata({ examples: ['-0.87641625'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'inline_object_14_values_inner' }),
)

export type InlineObject14ValuesInner = v.InferOutput<typeof InlineObject14ValuesInnerSchema>

export const InlineObject14Schema = v.pipe(
  v.object({
    meta: InlineObject14MetaSchema,
    values: v.pipe(
      v.array(InlineObject14ValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'inline_object_14' }),
)

export type InlineObject14 = v.InferOutput<typeof InlineObject14Schema>

export const InlineObject15MetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['SINH - Hyperbolic Sine'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'inline_object_15_meta_indicator' }),
)

export type InlineObject15MetaIndicator = v.InferOutput<typeof InlineObject15MetaIndicatorSchema>

export const InlineObject15MetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: InlineObject15MetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'inline_object_15_meta' }),
)

export type InlineObject15Meta = v.InferOutput<typeof InlineObject15MetaSchema>

export const InlineObject15ValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2025-05-29 17:08:00'] }),
    ),
    sinh: v.pipe(v.string(), v.description('SINH value'), v.metadata({ examples: ['+Inf'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'inline_object_15_values_inner' }),
)

export type InlineObject15ValuesInner = v.InferOutput<typeof InlineObject15ValuesInnerSchema>

export const InlineObject15Schema = v.pipe(
  v.object({
    meta: InlineObject15MetaSchema,
    values: v.pipe(
      v.array(InlineObject15ValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'inline_object_15' }),
)

export type InlineObject15 = v.InferOutput<typeof InlineObject15Schema>

export const InlineObject16MetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['TAN - Tangent'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'inline_object_16_meta_indicator' }),
)

export type InlineObject16MetaIndicator = v.InferOutput<typeof InlineObject16MetaIndicatorSchema>

export const InlineObject16MetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: InlineObject16MetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'inline_object_16_meta' }),
)

export type InlineObject16Meta = v.InferOutput<typeof InlineObject16MetaSchema>

export const InlineObject16ValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2025-05-29 13:12:00'] }),
    ),
    tan: v.pipe(v.string(), v.description('TAN value'), v.metadata({ examples: ['-1.29151'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'inline_object_16_values_inner' }),
)

export type InlineObject16ValuesInner = v.InferOutput<typeof InlineObject16ValuesInnerSchema>

export const InlineObject16Schema = v.pipe(
  v.object({
    meta: InlineObject16MetaSchema,
    values: v.pipe(
      v.array(InlineObject16ValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'inline_object_16' }),
)

export type InlineObject16 = v.InferOutput<typeof InlineObject16Schema>

export const InlineObject17MetaIndicatorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the technical indicator'),
        v.metadata({ examples: ['TANH - Hyperbolic Tangent'] }),
      ),
      series_type: v.pipe(
        v.string(),
        v.description('Price type on which technical indicator is calculated'),
        v.metadata({ examples: ['close'] }),
      ),
    }),
    v.description('Technical indicator information'),
  ),
  v.metadata({ ref: 'inline_object_17_meta_indicator' }),
)

export type InlineObject17MetaIndicator = v.InferOutput<typeof InlineObject17MetaIndicatorSchema>

export const InlineObject17MetaSchema = v.pipe(
  v.pipe(
    v.intersect([
      TimeSeriesIndicatorMetaSchema,
      v.partial(v.object({ indicator: InlineObject17MetaIndicatorSchema })),
    ]),
    v.description('Json object with request general information'),
  ),
  v.metadata({ ref: 'inline_object_17_meta' }),
)

export type InlineObject17Meta = v.InferOutput<typeof InlineObject17MetaSchema>

export const InlineObject17ValuesInnerSchema = v.pipe(
  v.object({
    datetime: v.pipe(
      v.string(),
      v.description(
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      ),
      v.metadata({ examples: ['2025-05-29 13:16:00'] }),
    ),
    tanh: v.pipe(v.string(), v.description('TANH value'), v.metadata({ examples: ['1'] })),
    open: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73500'] }),
      ),
    ),
    high: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.86000'] }),
      ),
    ),
    low: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['148.73000'] }),
      ),
    ),
    close: v.optional(
      v.pipe(
        v.string(),
        v.description('Close price at the end of the bar. Returned when `include_ohlc` is `true`.'),
        v.metadata({ examples: ['148.85001'] }),
      ),
    ),
    volume: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
        ),
        v.metadata({ examples: ['624277'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'inline_object_17_values_inner' }),
)

export type InlineObject17ValuesInner = v.InferOutput<typeof InlineObject17ValuesInnerSchema>

export const InlineObject17Schema = v.pipe(
  v.object({
    meta: InlineObject17MetaSchema,
    values: v.pipe(
      v.array(InlineObject17ValuesInnerSchema),
      v.description('Array of time series data points'),
    ),
    status: v.pipe(v.string(), v.description('Response status'), v.metadata({ examples: ['ok'] })),
  }),
  v.metadata({ ref: 'inline_object_17' }),
)

export type InlineObject17 = v.InferOutput<typeof InlineObject17Schema>

export const IntervalEnumSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'IntervalEnum' }),
)

export type IntervalEnum = v.InferOutput<typeof IntervalEnumSchema>

export const TypeEnumSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'TypeEnum' }),
)

export type TypeEnum = v.InferOutput<typeof TypeEnumSchema>

export const OrderEnumSchema = v.pipe(
  v.optional(v.picklist(['asc', 'desc']), 'desc'),
  v.metadata({ ref: 'OrderEnum' }),
)

export type OrderEnum = v.InferOutput<typeof OrderEnumSchema>

export const FormatEnumSchema = v.pipe(
  v.optional(v.picklist(['JSON', 'CSV']), 'JSON'),
  v.metadata({ ref: 'FormatEnum' }),
)

export type FormatEnum = v.InferOutput<typeof FormatEnumSchema>

export const AdjustEnumSchema = v.pipe(
  v.optional(v.picklist(['all', 'splits', 'dividends', 'none']), 'splits'),
  v.metadata({ ref: 'AdjustEnum' }),
)

export type AdjustEnum = v.InferOutput<typeof AdjustEnumSchema>

export const SeriesTypeEnumSchema = v.pipe(
  v.optional(v.picklist(['close', 'open', 'high', 'low', 'volume']), 'open'),
  v.metadata({ ref: 'SeriesTypeEnum' }),
)

export type SeriesTypeEnum = v.InferOutput<typeof SeriesTypeEnumSchema>

export const RatingChangeEnumSchema = v.pipe(
  v.picklist(['Maintains', 'Upgrade', 'Downgrade', 'Initiates', 'Reiterates']),
  v.metadata({ ref: 'RatingChangeEnum' }),
)

export type RatingChangeEnum = v.InferOutput<typeof RatingChangeEnumSchema>

export const MaTypeEnumSchema = v.pipe(
  v.optional(
    v.picklist(['SMA', 'EMA', 'WMA', 'DEMA', 'TEMA', 'TRIMA', 'KAMA', 'MAMA', 'T3MA']),
    'SMA',
  ),
  v.metadata({ ref: 'MaTypeEnum' }),
)

export type MaTypeEnum = v.InferOutput<typeof MaTypeEnumSchema>

export const PeriodEnumSchema = v.pipe(
  v.optional(v.picklist(['annual', 'quarterly']), 'annual'),
  v.metadata({ ref: 'PeriodEnum' }),
)

export type PeriodEnum = v.InferOutput<typeof PeriodEnumSchema>

export const RangeEnumSchema = v.pipe(
  v.optional(
    v.picklist(['last', 'next', '1m', '3m', '6m', 'ytd', '1y', '2y', '5y', 'full']),
    'last',
  ),
  v.metadata({ ref: 'RangeEnum' }),
)

export type RangeEnum = v.InferOutput<typeof RangeEnumSchema>

export const PeriodEarningsEnumSchema = v.pipe(
  v.picklist(['latest', 'next']),
  v.metadata({ ref: 'PeriodEarningsEnum' }),
)

export type PeriodEarningsEnum = v.InferOutput<typeof PeriodEarningsEnumSchema>

export const EndpointEnumSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'EndpointEnum' }),
)

export type EndpointEnum = v.InferOutput<typeof EndpointEnumSchema>

export const MarketEnumSchema = v.pipe(
  v.picklist(['stocks', 'etf', 'mutual_funds', 'forex', 'crypto']),
  v.metadata({ ref: 'MarketEnum' }),
)

export type MarketEnum = v.InferOutput<typeof MarketEnumSchema>

export const DirectionEnumSchema = v.pipe(
  v.optional(v.picklist(['gainers', 'losers']), 'gainers'),
  v.metadata({ ref: 'DirectionEnum' }),
)

export type DirectionEnum = v.InferOutput<typeof DirectionEnumSchema>

export const FormatMoneyMarketFundsListEnumSchema = v.pipe(
  v.optional(v.picklist(['json', 'csv']), 'json'),
  v.metadata({ ref: 'FormatMoneyMarketFundsListEnum' }),
)

export type FormatMoneyMarketFundsListEnum = v.InferOutput<
  typeof FormatMoneyMarketFundsListEnumSchema
>

export const SourceEnumSchema = v.pipe(
  v.picklist(['ofac', 'uk', 'eu', 'au']),
  v.metadata({ ref: 'SourceEnum' }),
)

export type SourceEnum = v.InferOutput<typeof SourceEnumSchema>

export const RangeSplitsEnumSchema = v.pipe(
  v.optional(v.picklist(['last', '1m', '3m', '6m', 'ytd', '1y', '2y', '5y', 'full']), 'last'),
  v.metadata({ ref: 'RangeSplitsEnum' }),
)

export type RangeSplitsEnum = v.InferOutput<typeof RangeSplitsEnumSchema>

export const SeriesTypeStochrsiEnumSchema = v.pipe(
  v.optional(v.picklist(['open', 'high', 'low', 'close']), 'close'),
  v.metadata({ ref: 'SeriesTypeStochrsiEnum' }),
)

export type SeriesTypeStochrsiEnum = v.InferOutput<typeof SeriesTypeStochrsiEnumSchema>

export const AuthorizationHeaderSecurityScheme = {
  description: 'Enter the token with the `apikey ` prefix, e.g. "apikey abcde12345".',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}
export const QueryParameterSecurityScheme = { in: 'query', name: 'apikey', type: 'apiKey' }

export const ApiBadRequestErrorResponseResponse = {
  content: { 'application/json': { schema: resolver(ApiBadRequestErrorResponseBodySchema) } },
  description: '',
}
export const ApiForbiddenErrorResponseResponse = {
  content: { 'application/json': { schema: resolver(ApiForbiddenErrorResponseBodySchema) } },
  description: '',
}
export const ApiInternalServerErrorResponseResponse = {
  content: { 'application/json': { schema: resolver(ApiInternalServerErrorResponseBodySchema) } },
  description: '',
}
export const ApiNotFoundErrorResponseResponse = {
  content: { 'application/json': { schema: resolver(ApiNotFoundErrorResponseBodySchema) } },
  description: '',
}
export const ApiParameterTooLongErrorResponseResponse = {
  content: { 'application/json': { schema: resolver(ApiParameterTooLongErrorResponseBodySchema) } },
  description: '',
}
export const ApiTooManyRequestsErrorResponseResponse = {
  content: { 'application/json': { schema: resolver(ApiTooManyRequestsErrorResponseBodySchema) } },
  description: '',
}
export const ApiUnauthorizedErrorResponseResponse = {
  content: { 'application/json': { schema: resolver(ApiUnauthorizedErrorResponseBodySchema) } },
  description: '',
}
export const ApiUsageResponseResponse = {
  content: { 'application/json': { schema: resolver(GetApiUsage200ResponseSchema) } },
  description: '',
}
export const BatchResponseResponse = {
  content: { 'application/json': { schema: resolver(Advanced200ResponseSchema) } },
  description: '',
}
export const BondsResponseResponse = {
  content: { 'application/json': { schema: resolver(GetBonds200ResponseSchema) } },
  description: '',
}
export const CommoditiesResponseResponse = {
  content: { 'application/json': { schema: resolver(GetCommodities200ResponseSchema) } },
  description: '',
}
export const CrossListingsResponseResponse = {
  content: { 'application/json': { schema: resolver(GetCrossListings200ResponseSchema) } },
  description: '',
}
export const CryptocurrenciesResponseResponse = {
  content: { 'application/json': { schema: resolver(GetCryptocurrencies200ResponseSchema) } },
  description: '',
}
export const CryptocurrencyExchangesResponseResponse = {
  content: {
    'application/json': { schema: resolver(GetCryptocurrencyExchanges200ResponseSchema) },
  },
  description: '',
}
export const CurrencyConversionResponseResponse = {
  content: { 'application/json': { schema: resolver(GetCurrencyConversion200ResponseSchema) } },
  description: '',
}
export const ETFsFamilyResponseResponse = {
  content: { 'application/json': { schema: resolver(GetETFsFamily200ResponseSchema) } },
  description: '',
}
export const ETFsListResponseResponse = {
  content: { 'application/json': { schema: resolver(GetETFsList200ResponseSchema) } },
  description: '',
}
export const ETFsTypeResponseResponse = {
  content: { 'application/json': { schema: resolver(GetETFsType200ResponseSchema) } },
  description: '',
}
export const EarliestTimestampResponseResponse = {
  content: { 'application/json': { schema: resolver(GetEarliestTimestamp200ResponseSchema) } },
  description: '',
}
export const EarningsCalendarResponseResponse = {
  content: { 'application/json': { schema: resolver(GetEarningsCalendar200ResponseSchema) } },
  description: '',
}
export const EarningsResponseResponse = {
  content: { 'application/json': { schema: resolver(GetEarnings200ResponseSchema) } },
  description: '',
}
export const EodResponseResponse = {
  content: { 'application/json': { schema: resolver(GetEod200ResponseSchema) } },
  description: '',
}
export const EtfResponseResponse = {
  content: { 'application/json': { schema: resolver(GetEtf200ResponseSchema) } },
  description: '',
}
export const ExchangeRateResponseResponse = {
  content: { 'application/json': { schema: resolver(GetExchangeRate200ResponseSchema) } },
  description: '',
}
export const ExchangeScheduleResponseResponse = {
  content: { 'application/json': { schema: resolver(GetExchangeSchedule200ResponseSchema) } },
  description: '',
}
export const ExchangesResponseResponse = {
  content: { 'application/json': { schema: resolver(GetExchanges200ResponseSchema) } },
  description: '',
}
export const ForexResponseResponse = {
  content: { 'application/json': { schema: resolver(GetForexPairs200ResponseSchema) } },
  description: '',
}
export const FundsResponseResponse = {
  content: { 'application/json': { schema: resolver(GetFunds200ResponseSchema) } },
  description: '',
}
export const GetAssetsResponseResponse = {
  content: { 'application/json': { schema: resolver(InlineObjectSchema) } },
  description: '',
}
export const GetCountriesResponseResponse = {
  content: { 'application/json': { schema: resolver(GetCountries200ResponseSchema) } },
  description: '',
}
export const GetInstrumentTypeResponseResponse = {
  content: { 'application/json': { schema: resolver(GetInstrumentType200ResponseSchema) } },
  description: '',
}
export const IndicesResponseResponse = {
  content: { 'application/json': { schema: resolver(InlineObject1Schema) } },
  description: '',
}
export const IntervalsResponseResponse = {
  content: { 'application/json': { schema: resolver(GetIntervals200ResponseSchema) } },
  description: '',
}
export const MarketMoversResponseValueResponse = {
  content: {},
  description: '',
  headers: {
    volume: {
      description: 'The trading volume of the symbol today',
      schema: resolver(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [108297] }),
        ),
      ),
    },
    symbol: {
      description: 'The exchange symbol ticker',
      schema: resolver(v.pipe(v.string(), v.metadata({ examples: ['BSET'] }))),
    },
    datetime: {
      description: 'The last updated datetime timestamp',
      schema: resolver(v.pipe(v.string(), v.metadata({ examples: ['2023-10-01 12:00:00Z'] }))),
    },
    high: {
      description: 'The highest price for the symbol today',
      schema: resolver(v.pipe(v.number(), v.metadata({ examples: [18] }))),
    },
    mic_code: {
      description: 'Market identifier code (MIC) under ISO 10383 standard',
      schema: resolver(v.pipe(v.string(), v.metadata({ examples: ['XNAS'] }))),
    },
    last: {
      description: 'The latest available price for the symbol today',
      schema: resolver(v.pipe(v.number(), v.metadata({ examples: [17.25] }))),
    },
    low: {
      description: 'The lowest price for the symbol today',
      schema: resolver(v.pipe(v.number(), v.metadata({ examples: [16.5] }))),
    },
    change: {
      description: 'The value of the change since the previous day',
      schema: resolver(v.pipe(v.number(), v.metadata({ examples: [3.31] }))),
    },
    name: {
      description: 'The official name of the instrument',
      schema: resolver(
        v.pipe(v.string(), v.metadata({ examples: ['Bassett Furniture Industries Inc'] })),
      ),
    },
    exchange: {
      description: 'Exchange where instrument is traded',
      schema: resolver(v.pipe(v.string(), v.metadata({ examples: ['NASDAQ'] }))),
    },
    percent_change: {
      description: 'The percentage change since the previous day',
      schema: resolver(v.pipe(v.number(), v.metadata({ examples: [23.74462] }))),
    },
  },
}
export const MarketStateResponseResponse = {
  content: { 'application/json': { schema: resolver(v.array(MarketStateResponseItemSchema)) } },
  description: '',
}
export const MoneyMarketFundsListResponseResponse = {
  content: { 'application/json': { schema: resolver(GetMoneyMarketFundsList200ResponseSchema) } },
  description: '',
}
export const MoneyMarketFundsWorldResponseResponse = {
  content: { 'application/json': { schema: resolver(GetMoneyMarketFundsWorld200ResponseSchema) } },
  description: '',
}
export const MutualFundsFamilyResponseResponse = {
  content: { 'application/json': { schema: resolver(GetMutualFundsFamily200ResponseSchema) } },
  description: '',
}
export const MutualFundsListResponseResponse = {
  content: { 'application/json': { schema: resolver(GetMutualFundsList200ResponseSchema) } },
  description: '',
}
export const MutualFundsTypeResponseResponse = {
  content: { 'application/json': { schema: resolver(GetMutualFundsType200ResponseSchema) } },
  description: '',
}
export const PressReleasesListParametersResponseResponse = {
  content: {
    'application/json': { schema: resolver(PressReleasesListParameters200ResponseSchema) },
  },
  description: '',
}
export const PriceResponseResponse = {
  content: { 'application/json': { schema: resolver(GetPrice200ResponseSchema) } },
  description: '',
}
export const QuoteResponseResponse = {
  content: { 'application/json': { schema: resolver(GetQuote200ResponseSchema) } },
  description: '',
}
export const ResponseAnalystRatingsLightResponse = {
  content: { 'application/json': { schema: resolver(GetAnalystRatingsLight200ResponseSchema) } },
  description: '',
}
export const ResponseAnalystRatingsUsEquitiesResponse = {
  content: {
    'application/json': { schema: resolver(GetAnalystRatingsUsEquities200ResponseSchema) },
  },
  description: '',
}
export const ResponseBalanceSheetResponse = {
  content: { 'application/json': { schema: resolver(GetBalanceSheet200ResponseSchema) } },
  description: '',
}
export const ResponseBalanceSheetConsolidatedResponse = {
  content: {
    'application/json': { schema: resolver(GetBalanceSheetConsolidated200ResponseSchema) },
  },
  description: '',
}
export const ResponseCashFlowResponse = {
  content: { 'application/json': { schema: resolver(GetCashFlow200ResponseSchema) } },
  description: '',
}
export const ResponseCashFlowConsolidatedResponse = {
  content: { 'application/json': { schema: resolver(GetCashFlowConsolidated200ResponseSchema) } },
  description: '',
}
export const ResponseDirectHoldersResponse = {
  content: { 'application/json': { schema: resolver(GetDirectHolders200ResponseSchema) } },
  description: '',
}
export const ResponseDividendsResponse = {
  content: { 'application/json': { schema: resolver(GetDividends200ResponseSchema) } },
  description: '',
}
export const ResponseDividendsCalendarResponse = {
  content: { 'application/json': { schema: resolver(v.array(DividendsCalendarItemSchema)) } },
  description: '',
}
export const ResponseETFsWorldResponse = {
  content: { 'application/json': { schema: resolver(GetETFsWorld200ResponseSchema) } },
  description: '',
}
export const ResponseETFsWorldCompositionResponse = {
  content: { 'application/json': { schema: resolver(GetETFsWorldComposition200ResponseSchema) } },
  description: '',
}
export const ResponseETFsWorldPerformanceResponse = {
  content: { 'application/json': { schema: resolver(GetETFsWorldPerformance200ResponseSchema) } },
  description: '',
}
export const ResponseETFsWorldPurchaseInfoResponse = {
  content: { 'application/json': { schema: resolver(InlineObject2Schema) } },
  description: '',
}
export const ResponseETFsWorldRatingsResponse = {
  content: { 'application/json': { schema: resolver(InlineObject3Schema) } },
  description: '',
}
export const ResponseETFsWorldRiskResponse = {
  content: { 'application/json': { schema: resolver(GetETFsWorldRisk200ResponseSchema) } },
  description: '',
}
export const ResponseETFsWorldSummaryResponse = {
  content: { 'application/json': { schema: resolver(GetETFsWorldSummary200ResponseSchema) } },
  description: '',
}
export const ResponseETFsWorldSustainabilityResponse = {
  content: { 'application/json': { schema: resolver(InlineObject4Schema) } },
  description: '',
}
export const ResponseEarningsEstimatesResponse = {
  content: { 'application/json': { schema: resolver(GetEarningsEstimate200ResponseSchema) } },
  description: '',
}
export const ResponseEdgarFilingsArchiveResponse = {
  content: { 'application/json': { schema: resolver(GetEdgarFilingsArchive200ResponseSchema) } },
  description: '',
}
export const ResponseEpsRevisionsResponse = {
  content: { 'application/json': { schema: resolver(GetEpsRevisions200ResponseSchema) } },
  description: '',
}
export const ResponseEpsTrendResponse = {
  content: { 'application/json': { schema: resolver(GetEpsTrend200ResponseSchema) } },
  description: '',
}
export const ResponseFundHoldersResponse = {
  content: { 'application/json': { schema: resolver(GetFundHolders200ResponseSchema) } },
  description: '',
}
export const ResponseGrowthEstimatesResponse = {
  content: { 'application/json': { schema: resolver(GetGrowthEstimates200ResponseSchema) } },
  description: '',
}
export const ResponseIncomeStatementResponse = {
  content: { 'application/json': { schema: resolver(GetIncomeStatement200ResponseSchema) } },
  description: '',
}
export const ResponseIncomeStatementConsolidatedResponse = {
  content: {
    'application/json': { schema: resolver(GetIncomeStatementConsolidated200ResponseSchema) },
  },
  description: '',
}
export const ResponseInsiderTransactionsResponse = {
  content: { 'application/json': { schema: resolver(GetInsiderTransactions200ResponseSchema) } },
  description: '',
}
export const ResponseInstitutionalHoldersResponse = {
  content: { 'application/json': { schema: resolver(GetInstitutionalHolders200ResponseSchema) } },
  description: '',
}
export const ResponseIpoCalendarResponse = {
  content: {
    'application/json': {
      schema: resolver(v.record(v.string(), v.array(GetIpoCalendar200ResponseValueInnerSchema))),
    },
  },
  description: '',
}
export const ResponseKeyExecutivesResponse = {
  content: { 'application/json': { schema: resolver(GetKeyExecutives200ResponseSchema) } },
  description: '',
}
export const ResponseLastChangesResponse = {
  content: { 'application/json': { schema: resolver(GetLastChanges200ResponseSchema) } },
  description: '',
}
export const ResponseLogoResponse = {
  content: { 'application/json': { schema: resolver(GetLogo200ResponseSchema) } },
  description: '',
}
export const ResponseMarketCapResponse = {
  content: { 'application/json': { schema: resolver(GetMarketCap200ResponseSchema) } },
  description: '',
}
export const ResponseMarketMoversResponse = {
  content: { 'application/json': { schema: resolver(MarketMoversResponseBodySchema) } },
  description: '',
}
export const ResponseMutualFundsWorldResponse = {
  content: { 'application/json': { schema: resolver(GetMutualFundsWorld200ResponseSchema) } },
  description: '',
}
export const ResponseMutualFundsWorldCompositionResponse = {
  content: {
    'application/json': { schema: resolver(GetMutualFundsWorldComposition200ResponseSchema) },
  },
  description: '',
}
export const ResponseMutualFundsWorldPerformanceResponse = {
  content: {
    'application/json': { schema: resolver(GetMutualFundsWorldPerformance200ResponseSchema) },
  },
  description: '',
}
export const ResponseMutualFundsWorldPurchaseInfoResponse = {
  content: {
    'application/json': { schema: resolver(GetMutualFundsWorldPurchaseInfo200ResponseSchema) },
  },
  description: '',
}
export const ResponseMutualFundsWorldRatingsResponse = {
  content: {
    'application/json': { schema: resolver(GetMutualFundsWorldRatings200ResponseSchema) },
  },
  description: '',
}
export const ResponseMutualFundsWorldRiskResponse = {
  content: { 'application/json': { schema: resolver(GetMutualFundsWorldRisk200ResponseSchema) } },
  description: '',
}
export const ResponseMutualFundsWorldSummaryResponse = {
  content: {
    'application/json': { schema: resolver(GetMutualFundsWorldSummary200ResponseSchema) },
  },
  description: '',
}
export const ResponseMutualFundsWorldSustainabilityResponse = {
  content: {
    'application/json': { schema: resolver(GetMutualFundsWorldSustainability200ResponseSchema) },
  },
  description: '',
}
export const ResponseOptionsChainResponse = {
  content: { 'application/json': { schema: resolver(InlineObject5Schema) } },
  description: '',
}
export const ResponseOptionsExpirationResponse = {
  content: { 'application/json': { schema: resolver(InlineObject6Schema) } },
  description: '',
}
export const ResponsePriceTargetResponse = {
  content: { 'application/json': { schema: resolver(GetPriceTarget200ResponseSchema) } },
  description: '',
}
export const ResponseProfileResponse = {
  content: { 'application/json': { schema: resolver(GetProfile200ResponseSchema) } },
  description: '',
}
export const ResponseRecommendationsResponse = {
  content: { 'application/json': { schema: resolver(GetRecommendations200ResponseSchema) } },
  description: '',
}
export const ResponseRevenueEstimateResponse = {
  content: { 'application/json': { schema: resolver(GetRevenueEstimate200ResponseSchema) } },
  description: '',
}
export const ResponseSourceSanctionedEntitiesResponse = {
  content: {
    'application/json': { schema: resolver(GetSourceSanctionedEntities200ResponseSchema) },
  },
  description: '',
}
export const ResponseSplitsResponse = {
  content: { 'application/json': { schema: resolver(GetSplits200ResponseSchema) } },
  description: '',
}
export const ResponseSplitsCalendarResponse = {
  content: { 'application/json': { schema: resolver(v.array(SplitsCalendarResponseItemSchema)) } },
  description: '',
}
export const ResponseStatisticsResponse = {
  content: { 'application/json': { schema: resolver(GetStatistics200ResponseSchema) } },
  description: '',
}
export const ResponseTaxInfoResponse = {
  content: { 'application/json': { schema: resolver(GetTaxInfo200ResponseSchema) } },
  description: '',
}
export const StockExchangesResponseResponse = {
  content: { 'application/json': { schema: resolver(InlineObject7Schema) } },
  description: '',
}
export const StocksResponseResponse = {
  content: { 'application/json': { schema: resolver(GetStocks200ResponseSchema) } },
  description: '',
}
export const SymbolSearchResponseResponse = {
  content: { 'application/json': { schema: resolver(GetSymbolSearch200ResponseSchema) } },
  description: '',
}
export const TechnicalIndicatorsResponseResponse = {
  content: { 'application/json': { schema: resolver(GetTechnicalIndicators200ResponseSchema) } },
  description: '',
}
export const TimeSeriesCrossResponseResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesCross200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeries200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseAcosResponse = {
  content: { 'application/json': { schema: resolver(InlineObject8Schema) } },
  description: '',
}
export const TimeSeriesResponseAdResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesAd200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseAdOscResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesAdOsc200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseAddResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesAdd200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseAdxResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesAdx200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseAdxrResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesAdxr200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseApoResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesApo200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseAroonResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesAroon200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseAroonOscResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesAroonOsc200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseAsinResponse = {
  content: { 'application/json': { schema: resolver(InlineObject9Schema) } },
  description: '',
}
export const TimeSeriesResponseAtanResponse = {
  content: { 'application/json': { schema: resolver(InlineObject10Schema) } },
  description: '',
}
export const TimeSeriesResponseAtrResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesAtr200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseAvgResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesAvg200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseAvgPriceResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesAvgPrice200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseBBandsResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesBBands200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseBetaResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesBeta200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseBopResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesBop200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseCciResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesCci200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseCeilResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesCeil200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseCmoResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesCmo200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseCoppockResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesCoppock200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseCorrelResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesCorrel200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseCosResponse = {
  content: { 'application/json': { schema: resolver(InlineObject11Schema) } },
  description: '',
}
export const TimeSeriesResponseCoshResponse = {
  content: { 'application/json': { schema: resolver(InlineObject12Schema) } },
  description: '',
}
export const TimeSeriesResponseCrsiResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesCrsi200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseDemaResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesDema200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseDivResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesDiv200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseDpoResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesDpo200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseDxResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesDx200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseEmaResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesEma200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseExpResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesExp200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseFloorResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesFloor200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseHeikinashiCandlesResponse = {
  content: {
    'application/json': { schema: resolver(GetTimeSeriesHeikinashiCandles200ResponseSchema) },
  },
  description: '',
}
export const TimeSeriesResponseHlc3Response = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesHlc3200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseHtDcPeriodResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesHtDcPeriod200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseHtDcPhaseResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesHtDcPhase200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseHtPhasorResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesHtPhasor200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseHtSineResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesHtSine200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseHtTrendModeResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesHtTrendMode200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseHtTrendlineResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesHtTrendline200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseIchimokuResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesIchimoku200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseKamaResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesKama200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseKeltnerResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesKeltner200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseKstResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesKst200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseLinearRegResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesLinearReg200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseLinearRegAngleResponse = {
  content: {
    'application/json': { schema: resolver(GetTimeSeriesLinearRegAngle200ResponseSchema) },
  },
  description: '',
}
export const TimeSeriesResponseLinearRegInterceptResponse = {
  content: {
    'application/json': { schema: resolver(GetTimeSeriesLinearRegIntercept200ResponseSchema) },
  },
  description: '',
}
export const TimeSeriesResponseLinearRegSlopeResponse = {
  content: {
    'application/json': { schema: resolver(GetTimeSeriesLinearRegSlope200ResponseSchema) },
  },
  description: '',
}
export const TimeSeriesResponseLnResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesLn200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseLog10Response = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesLog10200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseMaResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesMa200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseMaVpResponse = {
  content: { 'application/json': { schema: resolver(InlineObject13Schema) } },
  description: '',
}
export const TimeSeriesResponseMacdResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesMacd200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseMacdExtResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesMacdExt200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseMacdSlopeResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesMacdSlope200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseMamaResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesMama200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseMaxResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesMax200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseMaxIndexResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesMaxIndex200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseMcGinleyDynamicResponse = {
  content: {
    'application/json': { schema: resolver(GetTimeSeriesMcGinleyDynamic200ResponseSchema) },
  },
  description: '',
}
export const TimeSeriesResponseMedPriceResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesMedPrice200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseMfiResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesMfi200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseMidPointResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesMidPoint200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseMidPriceResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesMidPrice200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseMinResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesMin200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseMinIndexResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesMinIndex200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseMinMaxResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesMinMax200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseMinMaxIndexResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesMinMaxIndex200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseMinusDIResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesMinusDI200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseMinusDMResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesMinusDM200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseMomResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesMom200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseMultResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesMult200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseNatrResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesNatr200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseObvResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesObv200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponsePercentBResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesPercentB200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponsePivotPointsHLResponse = {
  content: {
    'application/json': { schema: resolver(GetTimeSeriesPivotPointsHL200ResponseSchema) },
  },
  description: '',
}
export const TimeSeriesResponsePlusDIResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesPlusDI200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponsePlusDMResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesPlusDM200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponsePpoResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesPpo200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseRocResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesRoc200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseRocpResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesRocp200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseRocrResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesRocr200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseRocr100Response = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesRocr100200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseRsiResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesRsi200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseRvolResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesRvol200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseSarResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesSar200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseSarExtResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesSarExt200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseSinResponse = {
  content: { 'application/json': { schema: resolver(InlineObject14Schema) } },
  description: '',
}
export const TimeSeriesResponseSinhResponse = {
  content: { 'application/json': { schema: resolver(InlineObject15Schema) } },
  description: '',
}
export const TimeSeriesResponseSmaResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesSma200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseSqrtResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesSqrt200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseStdDevResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesStdDev200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseStochResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesStoch200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseStochFResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesStochF200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseStochRsiResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesStochRsi200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseSubResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesSub200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseSumResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesSum200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseSuperTrendResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesSuperTrend200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseSuperTrendHeikinAshiCandlesResponse = {
  content: {
    'application/json': {
      schema: resolver(GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseSchema),
    },
  },
  description: '',
}
export const TimeSeriesResponseT3maResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesT3ma200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseTRangeResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesTRange200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseTanResponse = {
  content: { 'application/json': { schema: resolver(InlineObject16Schema) } },
  description: '',
}
export const TimeSeriesResponseTanhResponse = {
  content: { 'application/json': { schema: resolver(InlineObject17Schema) } },
  description: '',
}
export const TimeSeriesResponseTemaResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesTema200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseTrimaResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesTrima200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseTsfResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesTsf200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseTypPriceResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesTypPrice200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseUltOscResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesUltOsc200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseVarResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesVar200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseVwapResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesVwap200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseWclPriceResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesWclPrice200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseWillRResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesWillR200ResponseSchema) } },
  description: '',
}
export const TimeSeriesResponseWmaResponse = {
  content: { 'application/json': { schema: resolver(GetTimeSeriesWma200ResponseSchema) } },
  description: '',
}
