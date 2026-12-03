import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ScenarioSchema = v.partial(
  v.object({
    achieve_date: v.pipe(
      v.string(),
      v.description('For goals, the date that they should be achieved by.'),
    ),
    closing_balance: v.pipe(
      v.number(),
      v.description('The closing balance of the scenario.'),
      v.metadata({ examples: [5431.2] }),
    ),
    closing_balance_date: v.pipe(
      v.string(),
      v.description('The date of the closing balance.'),
      v.metadata({ examples: ['2018-02-27'] }),
    ),
    created_at: v.pipe(
      v.string(),
      v.description('When the scenario was created.'),
      v.metadata({ examples: ['2015-04-21T22:42:22Z'] }),
    ),
    current_balance: v.pipe(
      v.number(),
      v.description('The current balance of the scenario.'),
      v.metadata({ examples: [5431.2] }),
    ),
    current_balance_date: v.pipe(
      v.string(),
      v.description('The date of the current balance.'),
      v.metadata({ examples: ['2018-02-27'] }),
    ),
    current_balance_exchange_rate: v.pipe(
      v.number(),
      v.description(
        "The exchange rate between the scenario's currency and the user's base currency, when different. If the currencies are the same, null is returned.",
      ),
      v.metadata({ examples: [1.5] }),
    ),
    current_balance_in_base_currency: v.pipe(
      v.number(),
      v.description("The current balance of the scenario in the user's base currency."),
      v.metadata({ examples: [8146.8] }),
    ),
    description: v.pipe(
      v.string(),
      v.description('A short description of what the scenario is modelling.'),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The unique identifier of the scenario.'),
      v.metadata({ examples: [42] }),
    ),
    interest_rate: v.pipe(
      v.number(),
      v.description(
        'The amount of interest to apply to the balance. Will apply periodically depending on what `interest_rate_repeat_id` is set to.',
      ),
      v.metadata({ examples: [2.4] }),
    ),
    interest_rate_repeat_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'A number representing how often the interest should be applied. 0 is used for no interest, 2 is weekly, 3 is fortnightly, 4 is monthly, 5 is yearly and 7 for quarterly.',
      ),
      v.metadata({ examples: [4] }),
    ),
    'maximum-value': v.pipe(v.number(), v.metadata({ examples: [42] })),
    'minimum-value': v.pipe(v.number(), v.metadata({ examples: [4000] })),
    safe_balance: v.pipe(
      v.number(),
      v.description(
        "The current safe balance in the user's base currency, if safe balance is activated on the account associated with the scenario. If safe balance is not activated, then null is returned.",
      ),
      v.metadata({ examples: [5431.2] }),
    ),
    safe_balance_in_base_currency: v.pipe(
      v.number(),
      v.description(
        "The current safe balance in the user's base currency, if safe balance is activated on the account associated with the scenario. If safe balance is not available, then null is returned.",
      ),
      v.metadata({ examples: [8146.8] }),
    ),
    starting_balance: v.pipe(
      v.number(),
      v.description('The starting balance of the scenario.'),
      v.metadata({ examples: [2450] }),
    ),
    starting_balance_date: v.pipe(
      v.string(),
      v.description('The date of the starting balance.'),
      v.metadata({ examples: ['2018-02-27'] }),
    ),
    title: v.pipe(
      v.string(),
      v.description('The title of the scenario.'),
      v.metadata({ examples: ['Wedding'] }),
    ),
    type: v.pipe(
      v.picklist(['no-interest', 'savings', 'debt']),
      v.description('The type of the scenario.'),
      v.metadata({ examples: ['no-interest'] }),
    ),
    updated_at: v.pipe(
      v.string(),
      v.description('When the scenario was last updated.'),
      v.metadata({ examples: ['2015-04-21T22:42:22Z'] }),
    ),
  }),
)

export type Scenario = v.InferOutput<typeof ScenarioSchema>

export const InstitutionSchema = v.partial(
  v.object({
    created_at: v.pipe(
      v.string(),
      v.description('When the institution was created.'),
      v.metadata({ examples: ['2015-04-21T22:42:22Z'] }),
    ),
    currency_code: v.pipe(
      v.string(),
      v.description('The currency code of the institution.'),
      v.metadata({ examples: ['NZD'] }),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The unique identifier of the institution.'),
      v.metadata({ examples: [57] }),
    ),
    title: v.pipe(
      v.string(),
      v.description('The title of the institution.'),
      v.metadata({ examples: ['Bank of Foo'] }),
    ),
    updated_at: v.pipe(
      v.string(),
      v.description('When the institution was last updated.'),
      v.metadata({ examples: ['2015-04-21T22:42:22Z'] }),
    ),
  }),
)

export type Institution = v.InferOutput<typeof InstitutionSchema>

export const TransactionAccountSchema = v.partial(
  v.object({
    created_at: v.pipe(v.string(), v.metadata({ examples: ['2015-03-17T02:42:10Z'] })),
    currency_code: v.pipe(
      v.string(),
      v.description(
        'The currency that the account is in. This is determined by the account that the transaction account belongs to.',
      ),
      v.metadata({ examples: ['NZD'] }),
    ),
    current_balance: v.pipe(v.number(), v.metadata({ examples: [2694.39] })),
    current_balance_date: v.pipe(v.string(), v.metadata({ examples: ['2015-07-03'] })),
    current_balance_exchange_rate: v.pipe(
      v.number(),
      v.description(
        "The exchange rate between the transaction account's currency and the user's base currency, when different. If the currencies are the same, null is returned.",
      ),
      v.metadata({ examples: [1.5] }),
    ),
    current_balance_in_base_currency: v.pipe(
      v.number(),
      v.description("The current balance of the transaction account in the user's base currency."),
      v.metadata({ examples: [4041.59] }),
    ),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [96027] })),
    institution: InstitutionSchema,
    name: v.pipe(v.string(), v.metadata({ examples: ['Sample Credit'] })),
    number: v.pipe(v.string(), v.metadata({ examples: ['ASBCRD44554'] })),
    safe_balance: v.pipe(
      v.number(),
      v.description(
        'The current safe balance, if safe balance is activated and available for the transaction account. If safe balance is not available, then null is returned.',
      ),
      v.metadata({ examples: [2694.39] }),
    ),
    safe_balance_in_base_currency: v.pipe(
      v.number(),
      v.description(
        "The current safe balance in the user's base currency, if safe balance is activated and available for the transaction account. If safe balance is not available, then null is returned.",
      ),
      v.metadata({ examples: [4041.59] }),
    ),
    starting_balance: v.pipe(v.number(), v.metadata({ examples: [3547.45] })),
    starting_balance_date: v.pipe(v.string(), v.metadata({ examples: ['2015-03-15'] })),
    type: v.pipe(
      v.picklist([
        'bank',
        'credits',
        'cash',
        'stocks',
        'mortgage',
        'loans',
        'vehicle',
        'property',
        'insurance',
        'other_asset',
        'other_liability',
      ]),
      v.description('The type of the transaction account.'),
      v.metadata({ examples: ['bank'] }),
    ),
    updated_at: v.pipe(v.string(), v.metadata({ examples: ['2015-07-02T22:14:49Z'] })),
  }),
)

export type TransactionAccount = v.InferOutput<typeof TransactionAccountSchema>

export const AccountSchema = v.partial(
  v.object({
    created_at: v.pipe(
      v.string(),
      v.description('When the account was created.'),
      v.metadata({ examples: ['2018-02-27'] }),
    ),
    currency_code: v.pipe(
      v.string(),
      v.description('The currency code for the account.'),
      v.metadata({ examples: ['NZD'] }),
    ),
    current_balance: v.pipe(
      v.number(),
      v.description('The current balance of the account.'),
      v.metadata({ examples: [2694.39] }),
    ),
    current_balance_date: v.pipe(
      v.string(),
      v.description('The date of the current balance.'),
      v.metadata({ examples: ['2018-02-27'] }),
    ),
    current_balance_exchange_rate: v.pipe(
      v.number(),
      v.description(
        "The exchange rate between the account's currency and the user's base currency, when different. If the currencies are the same, null is returned.",
      ),
      v.metadata({ examples: [1.5] }),
    ),
    current_balance_in_base_currency: v.pipe(
      v.number(),
      v.description("The current balance of the account in the user's base currency."),
      v.metadata({ examples: [4041.59] }),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The unique identifier of the account.'),
      v.metadata({ examples: [42] }),
    ),
    is_net_worth: v.pipe(
      v.boolean(),
      v.description('Whether the account is a net worth asset.'),
      v.metadata({ examples: [false] }),
    ),
    primary_scenario: ScenarioSchema,
    primary_transaction_account: TransactionAccountSchema,
    safe_balance: v.pipe(
      v.number(),
      v.description(
        'The current safe balance, if safe balance is activated on the account. If safe balance is not activated, then null is returned.',
      ),
      v.metadata({ examples: [2694.39] }),
    ),
    safe_balance_in_base_currency: v.pipe(
      v.number(),
      v.description(
        "The current safe balance in the user's base currency, if safe balance is activated on the account. If safe balance is not activated, then null is returned.",
      ),
      v.metadata({ examples: [4041.59] }),
    ),
    scenarios: v.pipe(
      v.array(ScenarioSchema),
      v.description('All scenarios that compose the account, including the primary.'),
    ),
    title: v.pipe(
      v.string(),
      v.description('The title of the account.'),
      v.metadata({ examples: ['Bank of Foo'] }),
    ),
    transaction_accounts: v.pipe(
      v.array(TransactionAccountSchema),
      v.description('All transaction accounts that compose the account, including the primary.'),
    ),
    type: v.pipe(
      v.picklist([
        'bank',
        'credits',
        'cash',
        'stocks',
        'mortgage',
        'loans',
        'vehicle',
        'property',
        'insurance',
        'other_asset',
        'other_liability',
      ]),
      v.description('The type of the account.'),
      v.metadata({ examples: ['bank'] }),
    ),
    updated_at: v.pipe(
      v.string(),
      v.description('When the account was last updated.'),
      v.metadata({ examples: ['2018-02-27'] }),
    ),
  }),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const AttachmentSchema = v.partial(
  v.object({
    content_type: v.pipe(
      v.string(),
      v.description('The content type of the attachment.'),
      v.metadata({ examples: ['image/png'] }),
    ),
    content_type_meta: v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description('The content type description of the attachment.'),
          v.metadata({ examples: ['PNG image'] }),
        ),
        extension: v.pipe(
          v.string(),
          v.description('The extension type of the attachment.'),
          v.metadata({ examples: ['png'] }),
        ),
        title: v.pipe(
          v.string(),
          v.description('The content type title of the attachment.'),
          v.metadata({ examples: ['PNG'] }),
        ),
      }),
    ),
    created_at: v.pipe(
      v.string(),
      v.description('When the attachment was created.'),
      v.metadata({ examples: ['2015-08-16T02:17:02Z'] }),
    ),
    file_name: v.pipe(
      v.string(),
      v.description('The file name of the attachment.'),
      v.metadata({ examples: ['taxi.png'] }),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The unique identifier of the attachment'),
      v.metadata({ examples: [42] }),
    ),
    original_url: v.pipe(
      v.string(),
      v.description('The url of the attachment.'),
      v.metadata({ examples: ['https://image.com/image.png'] }),
    ),
    title: v.pipe(
      v.string(),
      v.description(
        'The title of the attachment. If blank or not provided, the title will be derived from the file name.',
      ),
      v.metadata({ examples: ['Invoice for taxi'] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('The type of attachment.'),
      v.metadata({ examples: ['image'] }),
    ),
    updated_at: v.pipe(
      v.string(),
      v.description('When the attachment was last updated.'),
      v.metadata({ examples: ['2015-08-16T02:17:02Z'] }),
    ),
    variants: v.partial(
      v.object({
        large_url: v.pipe(
          v.string(),
          v.description('The url of the large version of the attachment.'),
          v.metadata({ examples: ['https://image.com/image.png'] }),
        ),
        thumb_url: v.pipe(
          v.string(),
          v.description('The url of the thumb version of the attachment.'),
          v.metadata({ examples: ['https://image.com/image.png'] }),
        ),
      }),
    ),
  }),
)

export type Attachment = v.InferOutput<typeof AttachmentSchema>

export const PeriodSchema = v.partial(
  v.object({
    actual_amount: v.pipe(
      v.number(),
      v.description('The sum of all actuals (transactions) in the period.'),
      v.metadata({ examples: [-42.3] }),
    ),
    currency_code: v.pipe(
      v.string(),
      v.description('The currency of the period.'),
      v.metadata({ examples: ['nzd'] }),
    ),
    current: v.pipe(
      v.boolean(),
      v.description(
        "Whether this period is current, such that the current date (in the user's time zone) falls within the date range.",
      ),
      v.metadata({ examples: [true] }),
    ),
    end_date: v.pipe(
      v.string(),
      v.description('The end date of the period.'),
      v.metadata({ examples: ['2016-11-30'] }),
    ),
    forecast_amount: v.pipe(
      v.number(),
      v.description(
        'The sum of all forecast sources (budget events) in the period, for comparison against the actual amount.',
      ),
      v.metadata({ examples: [-60] }),
    ),
    over_budget: v.pipe(
      v.boolean(),
      v.description('Whether the budget has been exceeded in the period.'),
      v.metadata({ examples: [false] }),
    ),
    over_by: v.pipe(
      v.number(),
      v.description('How much the budget has been exceeded by in the period.'),
      v.metadata({ examples: [0] }),
    ),
    percentage_used: v.pipe(
      v.number(),
      v.description('The percentage of the budget that has been used in the period.'),
      v.metadata({ examples: [70.5] }),
    ),
    refund_amount: v.pipe(
      v.number(),
      v.description(
        'This attribute tracks the amount that has been refunded or deducted to the actual amount. When a category is set to "always expense", any credit transactions are treated as refunds and when set to "always income", any debit transactions are treated as deductions.',
      ),
      v.metadata({ examples: [5.6] }),
    ),
    start_date: v.pipe(
      v.string(),
      v.description('The start date of the period.'),
      v.metadata({ examples: ['2016-11-01'] }),
    ),
    under_budget: v.pipe(
      v.boolean(),
      v.description('Whether the budget has not been exceeded in the period.'),
      v.metadata({ examples: [true] }),
    ),
    under_by: v.pipe(
      v.number(),
      v.description('How much there is left in the budget for the period.'),
      v.metadata({ examples: [17.7] }),
    ),
  }),
)

export type Period = v.InferOutput<typeof PeriodSchema>

export const BudgetAnalysisSchema = v.partial(
  v.object({
    average_actual_amount: v.pipe(
      v.number(),
      v.description('The average actual (transactions) amount across all periods.'),
      v.metadata({ examples: [-42.3] }),
    ),
    average_forecast_amount: v.pipe(
      v.number(),
      v.description('The average budgeted amount across all periods.'),
      v.metadata({ examples: [-60] }),
    ),
    currency_code: v.pipe(
      v.string(),
      v.description('The currency of the budget analysis.'),
      v.metadata({ examples: ['nzd'] }),
    ),
    end_date: v.pipe(
      v.string(),
      v.description('The end date of the budget analysis.'),
      v.metadata({ examples: ['2016-11-30'] }),
    ),
    periods: v.pipe(
      v.array(PeriodSchema),
      v.description('The period analyses that this budget analysis comprises.'),
    ),
    start_date: v.pipe(
      v.string(),
      v.description('The start date of the budget analysis.'),
      v.metadata({ examples: ['2016-11-01'] }),
    ),
    total_actual_amount: v.pipe(
      v.number(),
      v.description('The total actual (transactions) amount across all periods.'),
      v.metadata({ examples: [-42.3] }),
    ),
    total_forecast_amount: v.pipe(
      v.number(),
      v.description('The total budgeted amount across all periods.'),
      v.metadata({ examples: [-60] }),
    ),
    total_over_by: v.pipe(
      v.number(),
      v.description('The total amount the budget was exceeded across all periods.'),
      v.metadata({ examples: [0] }),
    ),
    total_under_by: v.pipe(
      v.number(),
      v.description('The total amount the budget was under by across all periods.'),
      v.metadata({ examples: [17.7] }),
    ),
  }),
)

export type BudgetAnalysis = v.InferOutput<typeof BudgetAnalysisSchema>

type CategoryType = {
  children?: CategoryType[] | undefined
  colour?: string | undefined
  created_at?: string | undefined
  id?: number | undefined
  is_bill?: boolean | undefined
  is_transfer?: boolean | undefined
  parent_id?: number | undefined
  refund_behaviour?: 'debits_are_deductions' | 'credits_are_refunds' | null | undefined
  roll_up?: boolean | undefined
  title?: string | undefined
  updated_at?: string | undefined
}

export const CategorySchema: v.GenericSchema<CategoryType> = v.partial(
  v.object({
    children: v.pipe(
      v.array(v.lazy(() => CategorySchema)),
      v.description("The category's child categories."),
    ),
    colour: v.pipe(
      v.string(),
      v.description('The colour for the category.'),
      v.metadata({ examples: ['#00ff00'] }),
    ),
    created_at: v.pipe(
      v.string(),
      v.description('When the category was created.'),
      v.metadata({ examples: ['2015-08-16T02:17:02Z'] }),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The unique identifier of the category.'),
      v.metadata({ examples: [1438154] }),
    ),
    is_bill: v.pipe(
      v.boolean(),
      v.description(
        'Whether the category is a bill category. A bill category is when budgeted amounts are normally spent at once, instead of spread across a budgeting period. This category will be included in the bill reminder email when set to true.',
      ),
      v.metadata({ examples: [true] }),
    ),
    is_transfer: v.pipe(
      v.boolean(),
      v.description('Whether this category has been marked as a transfer category.'),
      v.metadata({ examples: [false] }),
    ),
    parent_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The unique identifier of the parent category of this category, or null if this category has no parent (i.e. is a top-level category)',
      ),
      v.metadata({ examples: [42] }),
    ),
    refund_behaviour: v.pipe(
      v.nullable(v.picklist(['debits_are_deductions', 'credits_are_refunds'])),
      v.description("How the category's refunds or deductions should be reported on."),
      v.metadata({ examples: ['credits_are_refunds'] }),
    ),
    roll_up: v.pipe(
      v.boolean(),
      v.description(
        "Whether the category's budget is rolled up into its parent category, if a parent category is present.",
      ),
      v.metadata({ examples: [false] }),
    ),
    title: v.pipe(
      v.string(),
      v.description('The title of the category.'),
      v.metadata({ examples: ['Beer'] }),
    ),
    updated_at: v.pipe(
      v.string(),
      v.description('When the category was last updated.'),
      v.metadata({ examples: ['2015-08-16T02:17:02Z'] }),
    ),
  }),
)

export type Category = v.InferOutput<typeof CategorySchema>

export const BudgetAnalysisPackageSchema = v.partial(
  v.object({
    category: CategorySchema,
    expense: BudgetAnalysisSchema,
    income: BudgetAnalysisSchema,
    is_transfer: v.pipe(
      v.boolean(),
      v.description(
        'Whether the expense budget analysis looks like a transfer to the income budget analysis, based on a number of heuristics.',
      ),
      v.metadata({ examples: [false] }),
    ),
  }),
)

export type BudgetAnalysisPackage = v.InferOutput<typeof BudgetAnalysisPackageSchema>

export const CategoryRuleSchema = v.partial(
  v.object({
    category: CategorySchema,
    created_at: v.pipe(
      v.string(),
      v.description('When the category rule was created.'),
      v.metadata({ examples: ['2019-07-09T10:06:02Z'] }),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The unique identifier of the category rule.'),
      v.metadata({ examples: [1438154] }),
    ),
    payee_matches: v.pipe(
      v.string(),
      v.description('The keyword/s to match the transactions payees.'),
      v.metadata({ examples: ['Countdown'] }),
    ),
    updated_at: v.pipe(
      v.string(),
      v.description('When the category rule was last updated.'),
      v.metadata({ examples: ['2019-07-09T10:06:02Z'] }),
    ),
  }),
)

export type CategoryRule = v.InferOutput<typeof CategoryRuleSchema>

export const CurrencySeparatorsSchema = v.partial(
  v.object({
    major: v.pipe(
      v.string(),
      v.description('The separator used in the major unit.'),
      v.metadata({ examples: [','] }),
    ),
    minor: v.pipe(
      v.string(),
      v.description('The seperator used for the minor unit.'),
      v.metadata({ examples: ['.'] }),
    ),
  }),
)

export type CurrencySeparators = v.InferOutput<typeof CurrencySeparatorsSchema>

export const CurrencySchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The ISO 4217 or unofficial currency code.'),
      v.metadata({ examples: ['nzd'] }),
    ),
    minor_unit: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of digits after the minor unit separator.'),
      v.metadata({ examples: [2] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the currency.'),
      v.metadata({ examples: ['New Zealand Dollar'] }),
    ),
    separators: CurrencySeparatorsSchema,
    symbol: v.pipe(
      v.string(),
      v.description('The symbol of the currency.'),
      v.metadata({ examples: ['$'] }),
    ),
  }),
)

export type Currency = v.InferOutput<typeof CurrencySchema>

export const ErrorSchema = v.partial(
  v.object({
    error: v.pipe(
      v.string(),
      v.description('A message describing the error that occurred.'),
      v.metadata({ examples: ['A message describing the error that occurred.'] }),
    ),
  }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const EventSchema = v.partial(
  v.object({
    amount: v.pipe(
      v.number(),
      v.description('The amount of the event.'),
      v.metadata({ examples: [250.5] }),
    ),
    amount_in_base_currency: v.pipe(
      v.number(),
      v.description("The amount of the event in the user's base currency."),
      v.metadata({ examples: [375.75] }),
    ),
    category: CategorySchema,
    colour: v.pipe(
      v.string(),
      v.description('The CSS hex-style colour of the event.'),
      v.metadata({ examples: ['#F63737'] }),
    ),
    currency_code: v.pipe(
      v.string(),
      v.description('The currency code of the event.'),
      v.metadata({ examples: ['nzd'] }),
    ),
    date: v.pipe(
      v.string(),
      v.description('The date of the event.'),
      v.metadata({ examples: ['2020-10-27'] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('The unique identifier of the event.'),
      v.metadata({ examples: ['42-1601942400'] }),
    ),
    infinite_series: v.pipe(
      v.boolean(),
      v.description('Whether the event repeats and does not have an end date.'),
      v.metadata({ examples: [true] }),
    ),
    note: v.pipe(
      v.string(),
      v.description('The note of the event.'),
      v.metadata({ examples: ['Buy more beer every Friday from the local brewery.'] }),
    ),
    repeat_interval: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The repeat interval of how often the event takes place.'),
      v.metadata({ examples: [1] }),
    ),
    repeat_type: v.pipe(
      v.picklist(['once', 'daily', 'weekly', 'fortnightly', 'monthly', 'yearly', 'each weekday']),
      v.description('The repeat type of the event.'),
      v.metadata({ examples: ['weekly'] }),
    ),
    scenario: ScenarioSchema,
    series_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The unique identifier of the series that the event belongs to.'),
      v.metadata({ examples: [42] }),
    ),
    series_start_id: v.pipe(
      v.string(),
      v.description("The unique identifier of the series followed by the series's start date."),
      v.metadata({ examples: ['42-1593993600'] }),
    ),
  }),
)

export type Event = v.InferOutput<typeof EventSchema>

export const SavedSearchSchema = v.partial(
  v.object({
    created_at: v.pipe(
      v.string(),
      v.description('When the saved search was created.'),
      v.metadata({ examples: ['2015-08-16T02:17:02Z'] }),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The unique identifier of the saved search.'),
      v.metadata({ examples: [42] }),
    ),
    title: v.pipe(
      v.string(),
      v.description('The title of the saved search.'),
      v.metadata({ examples: ['Craft beer'] }),
    ),
    updated_at: v.pipe(
      v.string(),
      v.description('When the saved search was last updated.'),
      v.metadata({ examples: ['2015-08-16T02:17:02Z'] }),
    ),
  }),
)

export type SavedSearch = v.InferOutput<typeof SavedSearchSchema>

export const TimeZoneSchema = v.partial(
  v.object({
    abbreviation: v.pipe(
      v.string(),
      v.description('The abbreviation of the time zone.'),
      v.metadata({ examples: ['NZDT'] }),
    ),
    formatted_name: v.pipe(
      v.string(),
      v.description('The formatted name of the time zone.'),
      v.metadata({ examples: ['(GMT+13:00) Auckland'] }),
    ),
    formatted_offset: v.pipe(
      v.string(),
      v.description('The formatted offset of the time zone.'),
      v.metadata({ examples: ['+13:00'] }),
    ),
    identifier: v.pipe(
      v.string(),
      v.description('The tz database name of the time zone.'),
      v.metadata({ examples: ['Pacific/Auckland'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the time zone.'),
      v.metadata({ examples: ['Auckland'] }),
    ),
    utc_offset: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description("The time zone's UTC offset in seconds."),
      v.metadata({ examples: [46800] }),
    ),
  }),
)

export type TimeZone = v.InferOutput<typeof TimeZoneSchema>

export const TransactionSchema = v.partial(
  v.object({
    amount: v.pipe(v.number(), v.metadata({ examples: [34.6] })),
    amount_in_base_currency: v.pipe(
      v.number(),
      v.description("The amount of the transaction in the user's base currency."),
      v.metadata({ examples: [51.9] }),
    ),
    category: CategorySchema,
    cheque_number: v.pipe(v.string(), v.metadata({ examples: ['503113643691'] })),
    closing_balance: v.pipe(
      v.number(),
      v.description('The closing balance of the account at the transaction.'),
      v.metadata({ examples: [4312.32] }),
    ),
    created_at: v.pipe(
      v.string(),
      v.description('When the transaction was created.'),
      v.metadata({ examples: ['2018-02-27T22:42:22Z'] }),
    ),
    date: v.pipe(
      v.string(),
      v.description('The date the transaction took place.'),
      v.metadata({ examples: ['2018-02-27'] }),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The unique identifier of the transaction.'),
      v.metadata({ examples: [42] }),
    ),
    is_transfer: v.pipe(
      v.boolean(),
      v.description('Whether the transaction is a transfer.'),
      v.metadata({ examples: [false] }),
    ),
    labels: v.pipe(v.array(v.string()), v.metadata({ examples: [['foo', 'bar', 'baz']] })),
    memo: v.pipe(v.string(), v.metadata({ examples: ['An example memo'] })),
    needs_review: v.pipe(
      v.boolean(),
      v.description('Whether the transaction needs to be reviewed.'),
      v.metadata({ examples: [true] }),
    ),
    note: v.pipe(v.string(), v.metadata({ examples: ['I spent way too much on cheese here'] })),
    original_payee: v.pipe(
      v.string(),
      v.description('The payee the transaction was created with.'),
      v.metadata({ examples: ['CARD4083ST MARTINS NEW WORLD CHRISTCHURCH'] }),
    ),
    payee: v.pipe(
      v.string(),
      v.description('The payee/merchant of the transaction.'),
      v.metadata({ examples: ['St Martins New World'] }),
    ),
    status: v.pipe(
      v.picklist(['pending', 'posted']),
      v.description(
        'The status of the transaction. Pending transactions are temporary and may be superseded later by their posted counterparts, which are permanent.',
      ),
    ),
    transaction_account: TransactionAccountSchema,
    type: v.pipe(
      v.picklist(['debit', 'credit']),
      v.description('Whether the transaction is a debit or a credit'),
      v.metadata({ examples: ['credit'] }),
    ),
    updated_at: v.pipe(
      v.string(),
      v.description('When the transaction was last updated.'),
      v.metadata({ examples: ['2018-02-27T22:42:22Z'] }),
    ),
    upload_source: v.pipe(
      v.string(),
      v.description('Where the transaction came from.'),
      v.metadata({ examples: ['file'] }),
    ),
  }),
)

export type Transaction = v.InferOutput<typeof TransactionSchema>

export const UserSchema = v.partial(
  v.object({
    always_show_base_currency: v.pipe(
      v.boolean(),
      v.description(
        'Whether the user wants to see all accounts in their base currency instead of the native account currency.',
      ),
      v.metadata({ examples: [false] }),
    ),
    available_accounts: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description("The user's total number of available accounts."),
      v.metadata({ examples: [3] }),
    ),
    available_budgets: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description("The user's total number of available budgets."),
      v.metadata({ examples: [3] }),
    ),
    avatar_url: v.pipe(
      v.string(),
      v.description("The URL to the user's avatar."),
      v.metadata({ examples: ['https://image.com/image.png'] }),
    ),
    base_currency_code: v.pipe(
      v.string(),
      v.description("The user's base currency."),
      v.metadata({ examples: ['NZD'] }),
    ),
    beta_user: v.pipe(
      v.boolean(),
      v.description('Whether the user has opted in to beta features.'),
      v.metadata({ examples: [true] }),
    ),
    created_at: v.pipe(
      v.string(),
      v.description('When the user signed up.'),
      v.metadata({ examples: ['2015-07-02T22:14:49Z'] }),
    ),
    email: v.pipe(
      v.string(),
      v.description("The user's email address."),
      v.metadata({ examples: ['user69@sample.com'] }),
    ),
    forecast_defer_recalculate: v.pipe(
      v.boolean(),
      v.description("Whether the user's forecast recalculation should be deferred."),
      v.metadata({ examples: [false] }),
    ),
    forecast_end_date: v.pipe(
      v.string(),
      v.description("The date that the user's forecast ends."),
      v.metadata({ examples: ['2015-07-15'] }),
    ),
    forecast_last_accessed_at: v.pipe(
      v.string(),
      v.description("When the user's forecast was last accessed."),
      v.metadata({ examples: ['2015-07-02T22:14:49Z'] }),
    ),
    forecast_last_updated_at: v.pipe(
      v.string(),
      v.description("When the user's forecast was last updated."),
      v.metadata({ examples: ['2015-07-02T22:14:49Z'] }),
    ),
    forecast_needs_recalculate: v.pipe(
      v.boolean(),
      v.description("Whether the user's forecast needs to be recalculated."),
      v.metadata({ examples: [true] }),
    ),
    forecast_start_date: v.pipe(
      v.string(),
      v.description("The date that the user's forecast starts."),
      v.metadata({ examples: ['2015-07-01'] }),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The unique identifier of the user.'),
      v.metadata({ examples: [42] }),
    ),
    is_reviewing_transactions: v.pipe(
      v.boolean(),
      v.description(
        'Whether the user wants to review new transactions, transfer transactions or categorisation.',
      ),
      v.metadata({ examples: [true] }),
    ),
    last_activity_at: v.pipe(
      v.string(),
      v.description(
        'When the user last interacted with PocketSmith, via any application or the API.',
      ),
      v.metadata({ examples: ['2015-07-02T22:14:49Z'] }),
    ),
    last_logged_in_at: v.pipe(
      v.string(),
      v.description('When the user last logged into PocketSmith.'),
      v.metadata({ examples: ['2015-07-02T22:14:49Z'] }),
    ),
    login: v.pipe(
      v.string(),
      v.description("The user's username."),
      v.metadata({ examples: ['sampleuser69'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The full name of the user, although not all users will have a name set.'),
      v.metadata({ examples: ['Foo Barrington'] }),
    ),
    time_zone: v.pipe(
      v.string(),
      v.description("The user's time zone."),
      v.metadata({ examples: ['Auckland'] }),
    ),
    updated_at: v.pipe(
      v.string(),
      v.description('When the user was last updated.'),
      v.metadata({ examples: ['2015-07-02T22:14:49Z'] }),
    ),
    using_multiple_currencies: v.pipe(
      v.boolean(),
      v.description('Whether the user has multiple currencies in use across their account.'),
      v.metadata({ examples: [true] }),
    ),
    week_start_day: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The day of the week the user wishes their calendars to start on. A number between 0 and 6, where 0 is Sunday and 6 is Saturday.',
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
)

export type User = v.InferOutput<typeof UserSchema>

export const EventIdParamsSchema = v.string()
export const ScenarioIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const UserIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)

export const DeveloperKeySecurityScheme = {
  description:
    'If you want to build a tool just for yourself, be it a desktop widget to display your balances or a tool to import transactions from a bank without a bank feed, you can use our developer keys feature. You can issue yourself a key which will give you persistent API access to just your account. You should rotate your keys regularly.',
  in: 'header',
  name: 'X-Developer-Key',
  type: 'apiKey',
}
export const Oauth2SecurityScheme = {
  description:
    "If you want to a create an app for PocketSmith that other PocketSmith users can use, you'll be using OAuth 2. To register an app with PocketSmith, please email us on api@pocketsmith.com. Let us know a bit about yourself and what you plan on building. When approved, you will be provided with your client_id and client_secret to start using OAuth. Then, check out our guide for integrating OAuth to get started.",
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://my.pocketsmith.com/oauth/authorize',
      scopes: {
        'accounts.read': 'Access to list and view transaction accounts',
        'accounts.write': 'Access to update and delete transaction accounts',
        'attachments.read': 'Access to view attachments',
        'attachments.write': 'Ability to create, update and delete attachments',
        'categories.read': 'Access to view categories',
        'categories.write': 'Ability to edit and delete categories',
        'events.read': 'Access to view events',
        'events.write': 'Ability to create, update and delete events',
        'transactions.read': 'Access to list and view accounts and transactions',
        'transactions.write': 'Access to create, update and delete transactions',
        'user.read': "Access the user's details and preferences",
        'user.write': "Access to change the user's details and preferences",
      },
      tokenUrl: 'https://api.pocketsmith.com/v2/oauth/access_token',
    },
  },
  type: 'oauth2',
}

export const _400Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Bad Request',
}
export const _403Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Not Allowed',
}
export const _404Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Not Found',
}
export const _409Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Conflict',
}
export const _422Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Validation Error',
}

export const getAccountsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: AccountSchema,
})

export const putAccountsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.partial(
    v.object({
      currency_code: v.pipe(
        v.string(),
        v.description('A new currency code for the account.'),
        v.metadata({ examples: ['NZD'] }),
      ),
      is_net_worth: v.pipe(
        v.boolean(),
        v.description('Whether the account is a net worth account.'),
        v.metadata({ examples: [false] }),
      ),
      title: v.pipe(
        v.string(),
        v.description('A new title for the account.'),
        v.metadata({ examples: ['Savings'] }),
      ),
      type: v.pipe(
        v.picklist([
          'bank',
          'credits',
          'cash',
          'loans',
          'mortgage',
          'stocks',
          'vehicle',
          'property',
          'insurance',
          'other_asset',
          'other_liability',
        ]),
        v.description('The type of the account.'),
        v.metadata({ examples: ['bank'] }),
      ),
    }),
  ),
  response: AccountSchema,
})

export const deleteAccountsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getAccountsIdTransactionsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      start_date: v.string(),
      end_date: v.string(),
      updated_since: v.string(),
      uncategorised: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      type: v.picklist(['debit', 'credit']),
      needs_review: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      search: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(TransactionSchema),
})

export const getAttachmentsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: AttachmentSchema,
})

export const putAttachmentsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.partial(
    v.object({
      title: v.pipe(
        v.string(),
        v.description(
          'The new title of the attachment. If the title is blank or not provided, the server will derive a title from the file name.',
        ),
        v.metadata({ examples: ['Invoice for taxi'] }),
      ),
    }),
  ),
  response: AttachmentSchema,
})

export const deleteAttachmentsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getCategoriesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: CategorySchema,
})

export const putCategoriesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.partial(
    v.object({
      colour: v.pipe(
        v.string(),
        v.description('A new CSS-style hex colour for the category.'),
        v.metadata({ examples: ['#e0e7ff'] }),
      ),
      is_bill: v.pipe(
        v.boolean(),
        v.description('Set the category as a bill category.'),
        v.metadata({ examples: [true] }),
      ),
      is_transfer: v.pipe(
        v.boolean(),
        v.description('Set the category as a transfer category.'),
        v.metadata({ examples: [false] }),
      ),
      parent_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The unique identifier of a parent category for the category, making this category a child of that category.',
        ),
        v.metadata({ examples: [42] }),
      ),
      refund_behaviour: v.pipe(
        v.nullable(v.picklist(['debits_are_deductions', 'credits_are_refunds'])),
        v.description('Set the refund behaviour of the category.'),
        v.metadata({ examples: ['credits_are_refunds'] }),
      ),
      roll_up: v.pipe(
        v.boolean(),
        v.description('Set the category to be rolled up into its parent category.'),
        v.metadata({ examples: [false] }),
      ),
      title: v.pipe(
        v.string(),
        v.description('A new title for the category.'),
        v.metadata({ examples: ['Food'] }),
      ),
    }),
  ),
  response: CategorySchema,
})

export const deleteCategoriesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const postCategoriesIdCategoryRulesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.pipe(
    v.looseObject({
      apply_to_all: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Apply the created category rule to all transactions.'),
          v.metadata({ examples: [false] }),
        ),
      ),
      apply_to_uncategorised: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Apply the created category rule to all uncategorised transactions.'),
          v.metadata({ examples: [true] }),
        ),
      ),
      payee_matches: v.pipe(
        v.string(),
        v.description('The keyword/s to match the transaction payees.'),
        v.metadata({ examples: ['Countdown'] }),
      ),
    }),
    v.check((input) => ['category_id'].every((key) => key in input)),
  ),
  response: CategoryRuleSchema,
})

export const getCategoriesIdTransactionsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      start_date: v.string(),
      end_date: v.string(),
      updated_since: v.string(),
      uncategorised: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      type: v.picklist(['debit', 'credit']),
      needs_review: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      search: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(TransactionSchema),
})

export const getCurrenciesHandler = defineHandler({ response: v.array(CurrencySchema) })

export const getCurrenciesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: CurrencySchema,
})

export const getEventsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: EventSchema,
})

export const putEventsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.object({
    amount: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The amount of the event. A positive amount is a credit, and a negative amount is a debit.',
        ),
        v.metadata({ examples: [11.5] }),
      ),
    ),
    behaviour: v.pipe(
      v.picklist(['one', 'forward', 'all']),
      v.description(
        'Whether the update applies only to this event, to all events within the series from this event or to all events within the series.',
      ),
      v.metadata({ examples: ['all'] }),
    ),
    note: v.optional(
      v.pipe(
        v.string(),
        v.description('A note for the event.'),
        v.metadata({ examples: ['Need more beer.'] }),
      ),
    ),
    repeat_interval: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The repeat interval of the event.'),
        v.metadata({ examples: [1] }),
      ),
    ),
    repeat_type: v.optional(
      v.pipe(
        v.picklist(['once', 'daily', 'weekly', 'fortnightly', 'monthly', 'yearly', 'each weekday']),
        v.description('The repeat type of the event.'),
        v.metadata({ examples: ['weekly'] }),
      ),
    ),
  }),
  response: EventSchema,
})

export const deleteEventsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({ behaviour: v.picklist(['one', 'forward', 'all']) }),
})

export const getInstitutionsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: InstitutionSchema,
})

export const putInstitutionsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.partial(
    v.object({
      currency_code: v.pipe(
        v.string(),
        v.description('A new currency code for the institution.'),
        v.metadata({ examples: ['NZD'] }),
      ),
      title: v.pipe(
        v.string(),
        v.description('A new title for the institution.'),
        v.metadata({ examples: ['Bank of Foo'] }),
      ),
    }),
  ),
  response: InstitutionSchema,
})

export const deleteInstitutionsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      merge_into_institution_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
})

export const getInstitutionsIdAccountsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.array(AccountSchema),
})

export const getMeHandler = defineHandler({ response: UserSchema })

export const getScenariosIdEventsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({ start_date: v.string(), end_date: v.string() }),
  response: v.array(EventSchema),
})

export const postScenariosIdEventsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({
    amount: v.pipe(
      v.number(),
      v.description(
        'The amount of the event. A positive amount is a credit, and a negative amount is a debit.',
      ),
      v.metadata({ examples: [11.5] }),
    ),
    category_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The unique identifier of the category for the event.'),
      v.metadata({ examples: [42] }),
    ),
    date: v.pipe(
      v.string(),
      v.description('The starting date of the event.'),
      v.metadata({ examples: ['2020-10-27'] }),
    ),
    note: v.optional(
      v.pipe(
        v.string(),
        v.description('A note for the event.'),
        v.metadata({ examples: ['New beers for sampling over the weekends.'] }),
      ),
    ),
    repeat_interval: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 1),
      v.description('The repeat interval of the event.'),
      v.metadata({ examples: [1] }),
    ),
    repeat_type: v.pipe(
      v.picklist(['once', 'daily', 'weekly', 'fortnightly', 'monthly', 'yearly', 'each weekday']),
      v.description('The repeat type of the event.'),
      v.metadata({ examples: ['weekly'] }),
    ),
  }),
  response: EventSchema,
})

export const getTimeZonesHandler = defineHandler({ response: v.array(TimeZoneSchema) })

export const getTransactionAccountsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: TransactionAccountSchema,
})

export const putTransactionAccountsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.partial(
    v.object({
      institution_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The unique identifier of a new institution for the transaction account.'),
        v.metadata({ examples: [42] }),
      ),
      starting_balance: v.pipe(
        v.number(),
        v.description('The starting balance amount of the transaction account.'),
        v.metadata({ examples: [3547.45] }),
      ),
      starting_balance_date: v.pipe(
        v.string(),
        v.description('The starting balance date of the transaction account.'),
        v.metadata({ examples: ['2015-03-15'] }),
      ),
    }),
  ),
  response: TransactionAccountSchema,
})

export const getTransactionAccountsIdTransactionsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      start_date: v.string(),
      end_date: v.string(),
      updated_since: v.string(),
      uncategorised: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      type: v.picklist(['debit', 'credit']),
      needs_review: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      search: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(TransactionSchema),
})

export const postTransactionAccountsIdTransactionsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({
    amount: v.pipe(
      v.number(),
      v.description(
        'The amount of the transaction. A positive amount is a credit, and a negative amount is a debit.',
      ),
      v.metadata({ examples: [11.5] }),
    ),
    category_id: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The unique identifier of a category for the transaction.'),
        v.metadata({ examples: [42] }),
      ),
    ),
    cheque_number: v.optional(
      v.pipe(v.string(), v.description('A cheque number for the transaction.')),
    ),
    date: v.pipe(
      v.string(),
      v.description('The date when the transaction occurred.'),
      v.metadata({ examples: ['2018-02-27'] }),
    ),
    is_transfer: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether the transaction should be indicated as a transfer.'),
        v.metadata({ examples: [false] }),
      ),
    ),
    labels: v.optional(
      v.pipe(
        v.string(),
        v.description('A set of comma-separated labels for the transaction.'),
        v.metadata({ examples: ['lunch,mexican'] }),
      ),
    ),
    memo: v.optional(v.pipe(v.string(), v.description('A memo for the transaction.'))),
    needs_review: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether the transaction needs to be reviewed or not.'),
        v.metadata({ examples: [false] }),
      ),
    ),
    note: v.optional(
      v.pipe(
        v.string(),
        v.description('A note for the transaction.'),
        v.metadata({ examples: ['I really enjoyed the loaded corn chips'] }),
      ),
    ),
    payee: v.pipe(
      v.string(),
      v.description('The payee/merchant of the transaction.'),
      v.metadata({ examples: ['Tex Otago'] }),
    ),
  }),
  response: TransactionSchema,
})

export const getTransactionsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: TransactionSchema,
})

export const putTransactionsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.partial(
    v.object({
      amount: v.pipe(
        v.number(),
        v.description('A new amount for the transaction.'),
        v.metadata({ examples: [225] }),
      ),
      category_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The unique identifier of a new category for the transaction.'),
        v.metadata({ examples: [42] }),
      ),
      cheque_number: v.pipe(
        v.string(),
        v.description('A new cheque number for the transaction.'),
        v.metadata({ examples: ['503113643691'] }),
      ),
      date: v.pipe(
        v.string(),
        v.description('A new date for the transaction.'),
        v.metadata({ examples: ['2018-02-27'] }),
      ),
      is_transfer: v.pipe(
        v.boolean(),
        v.description('Whether the transaction is a transfer or not.'),
        v.metadata({ examples: [false] }),
      ),
      labels: v.pipe(
        v.string(),
        v.description('A new comma-separated set of labels for the transaction.'),
        v.metadata({ examples: ['foo,bar,baz'] }),
      ),
      memo: v.pipe(
        v.string(),
        v.description('A new memo for the transaction.'),
        v.metadata({ examples: ['Rent'] }),
      ),
      needs_review: v.pipe(
        v.boolean(),
        v.description('Whether the transaction needs to be reviewed or not.'),
        v.metadata({ examples: [false] }),
      ),
      note: v.pipe(v.string(), v.description('A new note for the transaction.')),
      payee: v.pipe(
        v.string(),
        v.description('A new payee for the transaction.'),
        v.metadata({ examples: ['Bill'] }),
      ),
    }),
  ),
  response: TransactionSchema,
})

export const deleteTransactionsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getTransactionsIdAttachmentsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.array(AttachmentSchema),
})

export const postTransactionsIdAttachmentsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.partial(
    v.object({
      attachment_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The unique identifier of the attachment.'),
        v.metadata({ examples: [1438154] }),
      ),
    }),
  ),
  response: AttachmentSchema,
})

export const deleteTransactionsTransactionIdAttachmentsAttachmentIdHandler = defineHandler({
  param: v.object({
    transaction_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    attachment_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getUsersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: UserSchema,
})

export const putUsersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.partial(
    v.object({
      always_show_base_currency: v.pipe(
        v.boolean(),
        v.description(
          'Whether the user wishes to have all monetary values converted to their base currency.',
        ),
        v.metadata({ examples: [true] }),
      ),
      base_currency_code: v.pipe(
        v.string(),
        v.description('A new base currency code for the user.'),
        v.metadata({ examples: ['nzd'] }),
      ),
      beta_user: v.pipe(
        v.boolean(),
        v.description('Whether the user is a beta user, and wishes to try out new features.'),
        v.metadata({ examples: [true] }),
      ),
      email: v.pipe(
        v.string(),
        v.description('A new email address for the user.'),
        v.metadata({ examples: ['foo@bar.com'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('A new name for the user.'),
        v.metadata({ examples: ['John Appleseed'] }),
      ),
      time_zone: v.pipe(
        v.string(),
        v.description('A new time zone for the user.'),
        v.metadata({ examples: ['Auckland'] }),
      ),
      week_start_day: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The day of the week the user wishes their calendars to start on. A number between 0 and 6, where 0 is Sunday and 6 is Saturday.',
        ),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  response: UserSchema,
})

export const getUsersIdAccountsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.array(AccountSchema),
})

export const putUsersIdAccountsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({
    accounts: v.pipe(
      v.array(AccountSchema),
      v.description('List the account objects in their new display order.'),
    ),
  }),
  response: v.array(AccountSchema),
})

export const postUsersIdAccountsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({
    currency_code: v.pipe(
      v.string(),
      v.description('A currency code for the account.'),
      v.metadata({ examples: ['NZD'] }),
    ),
    institution_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID of the institution to create this account in.'),
      v.metadata({ examples: [42] }),
    ),
    title: v.pipe(
      v.string(),
      v.description('A title for the account.'),
      v.metadata({ examples: ['Foo'] }),
    ),
    type: v.pipe(
      v.picklist([
        'bank',
        'credits',
        'cash',
        'loans',
        'mortgage',
        'stocks',
        'vehicle',
        'property',
        'insurance',
        'other_asset',
        'other_liability',
      ]),
      v.description('The type of the account.'),
      v.metadata({ examples: ['bank'] }),
    ),
  }),
  response: AccountSchema,
})

export const getUsersIdAttachmentsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      unassigned: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(AttachmentSchema),
})

export const postUsersIdAttachmentsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.partial(
    v.object({
      file_data: v.pipe(
        v.pipe(v.string(), v.base64()),
        v.description(
          'The base64-encoded contents of the source file. The supported file types are png, jpg, pdf, xls, xlsx, doc, docx.',
        ),
      ),
      file_name: v.pipe(
        v.string(),
        v.description('The file name of the attachment.'),
        v.metadata({ examples: ['taxi.png'] }),
      ),
      title: v.pipe(
        v.string(),
        v.description(
          'The title of the attachment. If the title is blank or not provided, the title will derived from the file name.',
        ),
        v.metadata({ examples: ['Invoice for taxi'] }),
      ),
    }),
  ),
  response: AttachmentSchema,
})

export const getUsersIdBudgetHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      roll_up: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(BudgetAnalysisPackageSchema),
})

export const getUsersIdBudgetSummaryHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    period: v.picklist(['weeks', 'months', 'years', 'event']),
    interval: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    start_date: v.string(),
    end_date: v.string(),
  }),
  response: v.array(BudgetAnalysisPackageSchema),
})

export const getUsersIdCategoriesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.array(CategorySchema),
})

export const postUsersIdCategoriesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({
    colour: v.optional(
      v.pipe(
        v.string(),
        v.description('A CSS-style hex colour for the category.'),
        v.metadata({ examples: ['#e0e7ff'] }),
      ),
    ),
    is_bill: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Set the category as a bill category.'),
        v.metadata({ examples: [true] }),
      ),
    ),
    is_transfer: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Set the category as a transfer category.'),
        v.metadata({ examples: [false] }),
      ),
    ),
    parent_id: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The unique identifier of a category to be the parent of this category.'),
        v.metadata({ examples: [42] }),
      ),
    ),
    refund_behaviour: v.optional(
      v.pipe(
        v.nullable(v.picklist(['debits_are_deductions', 'credits_are_refunds'])),
        v.description('Set the refund behaviour of the category.'),
        v.metadata({ examples: ['credits_are_refunds'] }),
      ),
    ),
    roll_up: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Set the category to be rolled up into its parent category.'),
        v.metadata({ examples: [false] }),
      ),
    ),
    title: v.pipe(
      v.string(),
      v.description('A title for the category.'),
      v.metadata({ examples: ['Food'] }),
    ),
  }),
  response: CategorySchema,
})

export const getUsersIdCategoryRulesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.array(CategoryRuleSchema),
})

export const getUsersIdEventsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({ start_date: v.string(), end_date: v.string() }),
  response: v.array(EventSchema),
})

export const deleteUsersIdForecastCacheHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getUsersIdInstitutionsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.array(InstitutionSchema),
})

export const postUsersIdInstitutionsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({
    currency_code: v.pipe(
      v.string(),
      v.description('A currency code for the institution.'),
      v.metadata({ examples: ['NZD'] }),
    ),
    title: v.pipe(
      v.string(),
      v.description('A title for the institution.'),
      v.metadata({ examples: ['Bank of Foo'] }),
    ),
  }),
  response: InstitutionSchema,
})

export const getUsersIdLabelsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.array(v.string()),
})

export const getUsersIdSavedSearchesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.array(SavedSearchSchema),
})

export const getUsersIdTransactionAccountsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.array(TransactionAccountSchema),
})

export const getUsersIdTransactionsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      start_date: v.string(),
      end_date: v.string(),
      updated_since: v.string(),
      uncategorised: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      type: v.picklist(['debit', 'credit']),
      needs_review: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      search: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(TransactionSchema),
})

export const getUsersIdTrendAnalysisHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    period: v.picklist(['weeks', 'months', 'years', 'event']),
    interval: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    start_date: v.string(),
    end_date: v.string(),
    categories: v.string(),
    scenarios: v.string(),
  }),
  response: v.array(BudgetAnalysisPackageSchema),
})
