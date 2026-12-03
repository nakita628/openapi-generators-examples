import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const ScenarioSchema = z
  .object({
    achieve_date: z
      .string()
      .meta({ description: 'For goals, the date that they should be achieved by.' })
      .exactOptional(),
    closing_balance: z
      .number()
      .meta({ description: 'The closing balance of the scenario.', examples: [5431.2] })
      .exactOptional(),
    closing_balance_date: z
      .string()
      .meta({ description: 'The date of the closing balance.', examples: ['2018-02-27'] })
      .exactOptional(),
    created_at: z
      .string()
      .meta({ description: 'When the scenario was created.', examples: ['2015-04-21T22:42:22Z'] })
      .exactOptional(),
    current_balance: z
      .number()
      .meta({ description: 'The current balance of the scenario.', examples: [5431.2] })
      .exactOptional(),
    current_balance_date: z
      .string()
      .meta({ description: 'The date of the current balance.', examples: ['2018-02-27'] })
      .exactOptional(),
    current_balance_exchange_rate: z
      .number()
      .meta({
        description:
          "The exchange rate between the scenario's currency and the user's base currency, when different. If the currencies are the same, null is returned.",
        examples: [1.5],
      })
      .exactOptional(),
    current_balance_in_base_currency: z
      .number()
      .meta({
        description: "The current balance of the scenario in the user's base currency.",
        examples: [8146.8],
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'A short description of what the scenario is modelling.' })
      .exactOptional(),
    id: z
      .int()
      .meta({ description: 'The unique identifier of the scenario.', examples: [42] })
      .exactOptional(),
    interest_rate: z
      .number()
      .meta({
        description:
          'The amount of interest to apply to the balance. Will apply periodically depending on what `interest_rate_repeat_id` is set to.',
        examples: [2.4],
      })
      .exactOptional(),
    interest_rate_repeat_id: z
      .int()
      .meta({
        description:
          'A number representing how often the interest should be applied. 0 is used for no interest, 2 is weekly, 3 is fortnightly, 4 is monthly, 5 is yearly and 7 for quarterly.',
        examples: [4],
      })
      .exactOptional(),
    'maximum-value': z
      .number()
      .meta({ examples: [42] })
      .exactOptional(),
    'minimum-value': z
      .number()
      .meta({ examples: [4000] })
      .exactOptional(),
    safe_balance: z
      .number()
      .meta({
        description:
          "The current safe balance in the user's base currency, if safe balance is activated on the account associated with the scenario. If safe balance is not activated, then null is returned.",
        examples: [5431.2],
      })
      .exactOptional(),
    safe_balance_in_base_currency: z
      .number()
      .meta({
        description:
          "The current safe balance in the user's base currency, if safe balance is activated on the account associated with the scenario. If safe balance is not available, then null is returned.",
        examples: [8146.8],
      })
      .exactOptional(),
    starting_balance: z
      .number()
      .meta({ description: 'The starting balance of the scenario.', examples: [2450] })
      .exactOptional(),
    starting_balance_date: z
      .string()
      .meta({ description: 'The date of the starting balance.', examples: ['2018-02-27'] })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'The title of the scenario.', examples: ['Wedding'] })
      .exactOptional(),
    type: z
      .enum(['no-interest', 'savings', 'debt'])
      .meta({ description: 'The type of the scenario.', examples: ['no-interest'] })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'When the scenario was last updated.',
        examples: ['2015-04-21T22:42:22Z'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'Scenario' })

export type Scenario = z.infer<typeof ScenarioSchema>

export const InstitutionSchema = z
  .object({
    created_at: z
      .string()
      .meta({
        description: 'When the institution was created.',
        examples: ['2015-04-21T22:42:22Z'],
      })
      .exactOptional(),
    currency_code: z
      .string()
      .meta({ description: 'The currency code of the institution.', examples: ['NZD'] })
      .exactOptional(),
    id: z
      .int()
      .meta({ description: 'The unique identifier of the institution.', examples: [57] })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'The title of the institution.', examples: ['Bank of Foo'] })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'When the institution was last updated.',
        examples: ['2015-04-21T22:42:22Z'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'Institution' })

export type Institution = z.infer<typeof InstitutionSchema>

export const TransactionAccountSchema = z
  .object({
    created_at: z
      .string()
      .meta({ examples: ['2015-03-17T02:42:10Z'] })
      .exactOptional(),
    currency_code: z
      .string()
      .meta({
        description:
          'The currency that the account is in. This is determined by the account that the transaction account belongs to.',
        examples: ['NZD'],
      })
      .exactOptional(),
    current_balance: z
      .number()
      .meta({ examples: [2694.39] })
      .exactOptional(),
    current_balance_date: z
      .string()
      .meta({ examples: ['2015-07-03'] })
      .exactOptional(),
    current_balance_exchange_rate: z
      .number()
      .meta({
        description:
          "The exchange rate between the transaction account's currency and the user's base currency, when different. If the currencies are the same, null is returned.",
        examples: [1.5],
      })
      .exactOptional(),
    current_balance_in_base_currency: z
      .number()
      .meta({
        description: "The current balance of the transaction account in the user's base currency.",
        examples: [4041.59],
      })
      .exactOptional(),
    id: z
      .int()
      .meta({ examples: [96027] })
      .exactOptional(),
    institution: InstitutionSchema.exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Sample Credit'] })
      .exactOptional(),
    number: z
      .string()
      .meta({ examples: ['ASBCRD44554'] })
      .exactOptional(),
    safe_balance: z
      .number()
      .meta({
        description:
          'The current safe balance, if safe balance is activated and available for the transaction account. If safe balance is not available, then null is returned.',
        examples: [2694.39],
      })
      .exactOptional(),
    safe_balance_in_base_currency: z
      .number()
      .meta({
        description:
          "The current safe balance in the user's base currency, if safe balance is activated and available for the transaction account. If safe balance is not available, then null is returned.",
        examples: [4041.59],
      })
      .exactOptional(),
    starting_balance: z
      .number()
      .meta({ examples: [3547.45] })
      .exactOptional(),
    starting_balance_date: z
      .string()
      .meta({ examples: ['2015-03-15'] })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({ description: 'The type of the transaction account.', examples: ['bank'] })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({ examples: ['2015-07-02T22:14:49Z'] })
      .exactOptional(),
  })
  .meta({ ref: 'TransactionAccount' })

export type TransactionAccount = z.infer<typeof TransactionAccountSchema>

export const AccountSchema = z
  .object({
    created_at: z
      .string()
      .meta({ description: 'When the account was created.', examples: ['2018-02-27'] })
      .exactOptional(),
    currency_code: z
      .string()
      .meta({ description: 'The currency code for the account.', examples: ['NZD'] })
      .exactOptional(),
    current_balance: z
      .number()
      .meta({ description: 'The current balance of the account.', examples: [2694.39] })
      .exactOptional(),
    current_balance_date: z
      .string()
      .meta({ description: 'The date of the current balance.', examples: ['2018-02-27'] })
      .exactOptional(),
    current_balance_exchange_rate: z
      .number()
      .meta({
        description:
          "The exchange rate between the account's currency and the user's base currency, when different. If the currencies are the same, null is returned.",
        examples: [1.5],
      })
      .exactOptional(),
    current_balance_in_base_currency: z
      .number()
      .meta({
        description: "The current balance of the account in the user's base currency.",
        examples: [4041.59],
      })
      .exactOptional(),
    id: z
      .int()
      .meta({ description: 'The unique identifier of the account.', examples: [42] })
      .exactOptional(),
    is_net_worth: z
      .boolean()
      .meta({ description: 'Whether the account is a net worth asset.', examples: [false] })
      .exactOptional(),
    primary_scenario: ScenarioSchema.exactOptional(),
    primary_transaction_account: TransactionAccountSchema.exactOptional(),
    safe_balance: z
      .number()
      .meta({
        description:
          'The current safe balance, if safe balance is activated on the account. If safe balance is not activated, then null is returned.',
        examples: [2694.39],
      })
      .exactOptional(),
    safe_balance_in_base_currency: z
      .number()
      .meta({
        description:
          "The current safe balance in the user's base currency, if safe balance is activated on the account. If safe balance is not activated, then null is returned.",
        examples: [4041.59],
      })
      .exactOptional(),
    scenarios: z
      .array(ScenarioSchema)
      .meta({ description: 'All scenarios that compose the account, including the primary.' })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'The title of the account.', examples: ['Bank of Foo'] })
      .exactOptional(),
    transaction_accounts: z
      .array(TransactionAccountSchema)
      .meta({
        description: 'All transaction accounts that compose the account, including the primary.',
      })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({ description: 'The type of the account.', examples: ['bank'] })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({ description: 'When the account was last updated.', examples: ['2018-02-27'] })
      .exactOptional(),
  })
  .meta({ ref: 'Account' })

export type Account = z.infer<typeof AccountSchema>

export const AttachmentSchema = z
  .object({
    content_type: z
      .string()
      .meta({ description: 'The content type of the attachment.', examples: ['image/png'] })
      .exactOptional(),
    content_type_meta: z
      .object({
        description: z
          .string()
          .meta({
            description: 'The content type description of the attachment.',
            examples: ['PNG image'],
          })
          .exactOptional(),
        extension: z
          .string()
          .meta({ description: 'The extension type of the attachment.', examples: ['png'] })
          .exactOptional(),
        title: z
          .string()
          .meta({ description: 'The content type title of the attachment.', examples: ['PNG'] })
          .exactOptional(),
      })
      .exactOptional(),
    created_at: z
      .string()
      .meta({ description: 'When the attachment was created.', examples: ['2015-08-16T02:17:02Z'] })
      .exactOptional(),
    file_name: z
      .string()
      .meta({ description: 'The file name of the attachment.', examples: ['taxi.png'] })
      .exactOptional(),
    id: z
      .int()
      .meta({ description: 'The unique identifier of the attachment', examples: [42] })
      .exactOptional(),
    original_url: z
      .string()
      .meta({
        description: 'The url of the attachment.',
        examples: ['https://image.com/image.png'],
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'The title of the attachment. If blank or not provided, the title will be derived from the file name.',
        examples: ['Invoice for taxi'],
      })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'The type of attachment.', examples: ['image'] })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'When the attachment was last updated.',
        examples: ['2015-08-16T02:17:02Z'],
      })
      .exactOptional(),
    variants: z
      .object({
        large_url: z
          .string()
          .meta({
            description: 'The url of the large version of the attachment.',
            examples: ['https://image.com/image.png'],
          })
          .exactOptional(),
        thumb_url: z
          .string()
          .meta({
            description: 'The url of the thumb version of the attachment.',
            examples: ['https://image.com/image.png'],
          })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'Attachment' })

export type Attachment = z.infer<typeof AttachmentSchema>

export const PeriodSchema = z
  .object({
    actual_amount: z
      .number()
      .meta({
        description: 'The sum of all actuals (transactions) in the period.',
        examples: [-42.3],
      })
      .exactOptional(),
    currency_code: z
      .string()
      .meta({ description: 'The currency of the period.', examples: ['nzd'] })
      .exactOptional(),
    current: z
      .boolean()
      .meta({
        description:
          "Whether this period is current, such that the current date (in the user's time zone) falls within the date range.",
        examples: [true],
      })
      .exactOptional(),
    end_date: z
      .string()
      .meta({ description: 'The end date of the period.', examples: ['2016-11-30'] })
      .exactOptional(),
    forecast_amount: z
      .number()
      .meta({
        description:
          'The sum of all forecast sources (budget events) in the period, for comparison against the actual amount.',
        examples: [-60],
      })
      .exactOptional(),
    over_budget: z
      .boolean()
      .meta({
        description: 'Whether the budget has been exceeded in the period.',
        examples: [false],
      })
      .exactOptional(),
    over_by: z
      .number()
      .meta({
        description: 'How much the budget has been exceeded by in the period.',
        examples: [0],
      })
      .exactOptional(),
    percentage_used: z
      .number()
      .meta({
        description: 'The percentage of the budget that has been used in the period.',
        examples: [70.5],
      })
      .exactOptional(),
    refund_amount: z
      .number()
      .meta({
        description:
          'This attribute tracks the amount that has been refunded or deducted to the actual amount. When a category is set to "always expense", any credit transactions are treated as refunds and when set to "always income", any debit transactions are treated as deductions.',
        examples: [5.6],
      })
      .exactOptional(),
    start_date: z
      .string()
      .meta({ description: 'The start date of the period.', examples: ['2016-11-01'] })
      .exactOptional(),
    under_budget: z
      .boolean()
      .meta({
        description: 'Whether the budget has not been exceeded in the period.',
        examples: [true],
      })
      .exactOptional(),
    under_by: z
      .number()
      .meta({
        description: 'How much there is left in the budget for the period.',
        examples: [17.7],
      })
      .exactOptional(),
  })
  .meta({ ref: 'Period' })

export type Period = z.infer<typeof PeriodSchema>

export const BudgetAnalysisSchema = z
  .object({
    average_actual_amount: z
      .number()
      .meta({
        description: 'The average actual (transactions) amount across all periods.',
        examples: [-42.3],
      })
      .exactOptional(),
    average_forecast_amount: z
      .number()
      .meta({ description: 'The average budgeted amount across all periods.', examples: [-60] })
      .exactOptional(),
    currency_code: z
      .string()
      .meta({ description: 'The currency of the budget analysis.', examples: ['nzd'] })
      .exactOptional(),
    end_date: z
      .string()
      .meta({ description: 'The end date of the budget analysis.', examples: ['2016-11-30'] })
      .exactOptional(),
    periods: z
      .array(PeriodSchema)
      .meta({ description: 'The period analyses that this budget analysis comprises.' })
      .exactOptional(),
    start_date: z
      .string()
      .meta({ description: 'The start date of the budget analysis.', examples: ['2016-11-01'] })
      .exactOptional(),
    total_actual_amount: z
      .number()
      .meta({
        description: 'The total actual (transactions) amount across all periods.',
        examples: [-42.3],
      })
      .exactOptional(),
    total_forecast_amount: z
      .number()
      .meta({ description: 'The total budgeted amount across all periods.', examples: [-60] })
      .exactOptional(),
    total_over_by: z
      .number()
      .meta({
        description: 'The total amount the budget was exceeded across all periods.',
        examples: [0],
      })
      .exactOptional(),
    total_under_by: z
      .number()
      .meta({
        description: 'The total amount the budget was under by across all periods.',
        examples: [17.7],
      })
      .exactOptional(),
  })
  .meta({ ref: 'BudgetAnalysis' })

export type BudgetAnalysis = z.infer<typeof BudgetAnalysisSchema>

type CategoryType = {
  children?: CategoryType[]
  colour?: string
  created_at?: string
  id?: number
  is_bill?: boolean
  is_transfer?: boolean
  parent_id?: number
  refund_behaviour?: 'debits_are_deductions' | 'credits_are_refunds' | null
  roll_up?: boolean
  title?: string
  updated_at?: string
}

export const CategorySchema: z.ZodType<CategoryType> = z
  .object({
    children: z
      .array(z.lazy(() => CategorySchema))
      .meta({ description: "The category's child categories." })
      .exactOptional(),
    colour: z
      .string()
      .meta({ description: 'The colour for the category.', examples: ['#00ff00'] })
      .exactOptional(),
    created_at: z
      .string()
      .meta({ description: 'When the category was created.', examples: ['2015-08-16T02:17:02Z'] })
      .exactOptional(),
    id: z
      .int()
      .meta({ description: 'The unique identifier of the category.', examples: [1438154] })
      .exactOptional(),
    is_bill: z
      .boolean()
      .meta({
        description:
          'Whether the category is a bill category. A bill category is when budgeted amounts are normally spent at once, instead of spread across a budgeting period. This category will be included in the bill reminder email when set to true.',
        examples: [true],
      })
      .exactOptional(),
    is_transfer: z
      .boolean()
      .meta({
        description: 'Whether this category has been marked as a transfer category.',
        examples: [false],
      })
      .exactOptional(),
    parent_id: z
      .int()
      .meta({
        description:
          'The unique identifier of the parent category of this category, or null if this category has no parent (i.e. is a top-level category)',
        examples: [42],
      })
      .exactOptional(),
    refund_behaviour: z
      .enum(['debits_are_deductions', 'credits_are_refunds'])
      .nullable()
      .meta({
        description: "How the category's refunds or deductions should be reported on.",
        examples: ['credits_are_refunds'],
      })
      .exactOptional(),
    roll_up: z
      .boolean()
      .meta({
        description:
          "Whether the category's budget is rolled up into its parent category, if a parent category is present.",
        examples: [false],
      })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'The title of the category.', examples: ['Beer'] })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'When the category was last updated.',
        examples: ['2015-08-16T02:17:02Z'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'Category' })

export type Category = z.infer<typeof CategorySchema>

export const BudgetAnalysisPackageSchema = z
  .object({
    category: CategorySchema.exactOptional(),
    expense: BudgetAnalysisSchema.exactOptional(),
    income: BudgetAnalysisSchema.exactOptional(),
    is_transfer: z
      .boolean()
      .meta({
        description:
          'Whether the expense budget analysis looks like a transfer to the income budget analysis, based on a number of heuristics.',
        examples: [false],
      })
      .exactOptional(),
  })
  .meta({ ref: 'BudgetAnalysisPackage' })

export type BudgetAnalysisPackage = z.infer<typeof BudgetAnalysisPackageSchema>

export const CategoryRuleSchema = z
  .object({
    category: CategorySchema.exactOptional(),
    created_at: z
      .string()
      .meta({
        description: 'When the category rule was created.',
        examples: ['2019-07-09T10:06:02Z'],
      })
      .exactOptional(),
    id: z
      .int()
      .meta({ description: 'The unique identifier of the category rule.', examples: [1438154] })
      .exactOptional(),
    payee_matches: z
      .string()
      .meta({
        description: 'The keyword/s to match the transactions payees.',
        examples: ['Countdown'],
      })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'When the category rule was last updated.',
        examples: ['2019-07-09T10:06:02Z'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'CategoryRule' })

export type CategoryRule = z.infer<typeof CategoryRuleSchema>

export const CurrencySeparatorsSchema = z
  .object({
    major: z
      .string()
      .meta({ description: 'The separator used in the major unit.', examples: [','] })
      .exactOptional(),
    minor: z
      .string()
      .meta({ description: 'The seperator used for the minor unit.', examples: ['.'] })
      .exactOptional(),
  })
  .meta({ ref: 'CurrencySeparators' })

export type CurrencySeparators = z.infer<typeof CurrencySeparatorsSchema>

export const CurrencySchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The ISO 4217 or unofficial currency code.', examples: ['nzd'] })
      .exactOptional(),
    minor_unit: z
      .int()
      .meta({ description: 'The number of digits after the minor unit separator.', examples: [2] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the currency.', examples: ['New Zealand Dollar'] })
      .exactOptional(),
    separators: CurrencySeparatorsSchema.exactOptional(),
    symbol: z
      .string()
      .meta({ description: 'The symbol of the currency.', examples: ['$'] })
      .exactOptional(),
  })
  .meta({ ref: 'Currency' })

export type Currency = z.infer<typeof CurrencySchema>

export const ErrorSchema = z
  .object({
    error: z
      .string()
      .meta({
        description: 'A message describing the error that occurred.',
        examples: ['A message describing the error that occurred.'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'Error' })

export type Error = z.infer<typeof ErrorSchema>

export const EventSchema = z
  .object({
    amount: z
      .number()
      .meta({ description: 'The amount of the event.', examples: [250.5] })
      .exactOptional(),
    amount_in_base_currency: z
      .number()
      .meta({
        description: "The amount of the event in the user's base currency.",
        examples: [375.75],
      })
      .exactOptional(),
    category: CategorySchema.exactOptional(),
    colour: z
      .string()
      .meta({ description: 'The CSS hex-style colour of the event.', examples: ['#F63737'] })
      .exactOptional(),
    currency_code: z
      .string()
      .meta({ description: 'The currency code of the event.', examples: ['nzd'] })
      .exactOptional(),
    date: z
      .string()
      .meta({ description: 'The date of the event.', examples: ['2020-10-27'] })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique identifier of the event.', examples: ['42-1601942400'] })
      .exactOptional(),
    infinite_series: z
      .boolean()
      .meta({
        description: 'Whether the event repeats and does not have an end date.',
        examples: [true],
      })
      .exactOptional(),
    note: z
      .string()
      .meta({
        description: 'The note of the event.',
        examples: ['Buy more beer every Friday from the local brewery.'],
      })
      .exactOptional(),
    repeat_interval: z
      .int()
      .meta({
        description: 'The repeat interval of how often the event takes place.',
        examples: [1],
      })
      .exactOptional(),
    repeat_type: z
      .enum(['once', 'daily', 'weekly', 'fortnightly', 'monthly', 'yearly', 'each weekday'])
      .meta({ description: 'The repeat type of the event.', examples: ['weekly'] })
      .exactOptional(),
    scenario: ScenarioSchema.exactOptional(),
    series_id: z
      .int()
      .meta({
        description: 'The unique identifier of the series that the event belongs to.',
        examples: [42],
      })
      .exactOptional(),
    series_start_id: z
      .string()
      .meta({
        description: "The unique identifier of the series followed by the series's start date.",
        examples: ['42-1593993600'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'Event' })

export type Event = z.infer<typeof EventSchema>

export const SavedSearchSchema = z
  .object({
    created_at: z
      .string()
      .meta({
        description: 'When the saved search was created.',
        examples: ['2015-08-16T02:17:02Z'],
      })
      .exactOptional(),
    id: z
      .int()
      .meta({ description: 'The unique identifier of the saved search.', examples: [42] })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'The title of the saved search.', examples: ['Craft beer'] })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'When the saved search was last updated.',
        examples: ['2015-08-16T02:17:02Z'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'SavedSearch' })

export type SavedSearch = z.infer<typeof SavedSearchSchema>

export const TimeZoneSchema = z
  .object({
    abbreviation: z
      .string()
      .meta({ description: 'The abbreviation of the time zone.', examples: ['NZDT'] })
      .exactOptional(),
    formatted_name: z
      .string()
      .meta({
        description: 'The formatted name of the time zone.',
        examples: ['(GMT+13:00) Auckland'],
      })
      .exactOptional(),
    formatted_offset: z
      .string()
      .meta({ description: 'The formatted offset of the time zone.', examples: ['+13:00'] })
      .exactOptional(),
    identifier: z
      .string()
      .meta({
        description: 'The tz database name of the time zone.',
        examples: ['Pacific/Auckland'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the time zone.', examples: ['Auckland'] })
      .exactOptional(),
    utc_offset: z
      .int()
      .meta({ description: "The time zone's UTC offset in seconds.", examples: [46800] })
      .exactOptional(),
  })
  .meta({ ref: 'TimeZone' })

export type TimeZone = z.infer<typeof TimeZoneSchema>

export const TransactionSchema = z
  .object({
    amount: z
      .number()
      .meta({ examples: [34.6] })
      .exactOptional(),
    amount_in_base_currency: z
      .number()
      .meta({
        description: "The amount of the transaction in the user's base currency.",
        examples: [51.9],
      })
      .exactOptional(),
    category: CategorySchema.exactOptional(),
    cheque_number: z
      .string()
      .meta({ examples: ['503113643691'] })
      .exactOptional(),
    closing_balance: z
      .number()
      .meta({
        description: 'The closing balance of the account at the transaction.',
        examples: [4312.32],
      })
      .exactOptional(),
    created_at: z
      .string()
      .meta({
        description: 'When the transaction was created.',
        examples: ['2018-02-27T22:42:22Z'],
      })
      .exactOptional(),
    date: z
      .string()
      .meta({ description: 'The date the transaction took place.', examples: ['2018-02-27'] })
      .exactOptional(),
    id: z
      .int()
      .meta({ description: 'The unique identifier of the transaction.', examples: [42] })
      .exactOptional(),
    is_transfer: z
      .boolean()
      .meta({ description: 'Whether the transaction is a transfer.', examples: [false] })
      .exactOptional(),
    labels: z
      .array(z.string())
      .meta({ examples: [['foo', 'bar', 'baz']] })
      .exactOptional(),
    memo: z
      .string()
      .meta({ examples: ['An example memo'] })
      .exactOptional(),
    needs_review: z
      .boolean()
      .meta({ description: 'Whether the transaction needs to be reviewed.', examples: [true] })
      .exactOptional(),
    note: z
      .string()
      .meta({ examples: ['I spent way too much on cheese here'] })
      .exactOptional(),
    original_payee: z
      .string()
      .meta({
        description: 'The payee the transaction was created with.',
        examples: ['CARD4083ST MARTINS NEW WORLD CHRISTCHURCH'],
      })
      .exactOptional(),
    payee: z
      .string()
      .meta({
        description: 'The payee/merchant of the transaction.',
        examples: ['St Martins New World'],
      })
      .exactOptional(),
    status: z
      .enum(['pending', 'posted'])
      .meta({
        description:
          'The status of the transaction. Pending transactions are temporary and may be superseded later by their posted counterparts, which are permanent.',
      })
      .exactOptional(),
    transaction_account: TransactionAccountSchema.exactOptional(),
    type: z
      .enum(['debit', 'credit'])
      .meta({ description: 'Whether the transaction is a debit or a credit', examples: ['credit'] })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({
        description: 'When the transaction was last updated.',
        examples: ['2018-02-27T22:42:22Z'],
      })
      .exactOptional(),
    upload_source: z
      .string()
      .meta({ description: 'Where the transaction came from.', examples: ['file'] })
      .exactOptional(),
  })
  .meta({ ref: 'Transaction' })

export type Transaction = z.infer<typeof TransactionSchema>

export const UserSchema = z
  .object({
    always_show_base_currency: z
      .boolean()
      .meta({
        description:
          'Whether the user wants to see all accounts in their base currency instead of the native account currency.',
        examples: [false],
      })
      .exactOptional(),
    available_accounts: z
      .int()
      .meta({ description: "The user's total number of available accounts.", examples: [3] })
      .exactOptional(),
    available_budgets: z
      .int()
      .meta({ description: "The user's total number of available budgets.", examples: [3] })
      .exactOptional(),
    avatar_url: z
      .string()
      .meta({
        description: "The URL to the user's avatar.",
        examples: ['https://image.com/image.png'],
      })
      .exactOptional(),
    base_currency_code: z
      .string()
      .meta({ description: "The user's base currency.", examples: ['NZD'] })
      .exactOptional(),
    beta_user: z
      .boolean()
      .meta({ description: 'Whether the user has opted in to beta features.', examples: [true] })
      .exactOptional(),
    created_at: z
      .string()
      .meta({ description: 'When the user signed up.', examples: ['2015-07-02T22:14:49Z'] })
      .exactOptional(),
    email: z
      .string()
      .meta({ description: "The user's email address.", examples: ['user69@sample.com'] })
      .exactOptional(),
    forecast_defer_recalculate: z
      .boolean()
      .meta({
        description: "Whether the user's forecast recalculation should be deferred.",
        examples: [false],
      })
      .exactOptional(),
    forecast_end_date: z
      .string()
      .meta({ description: "The date that the user's forecast ends.", examples: ['2015-07-15'] })
      .exactOptional(),
    forecast_last_accessed_at: z
      .string()
      .meta({
        description: "When the user's forecast was last accessed.",
        examples: ['2015-07-02T22:14:49Z'],
      })
      .exactOptional(),
    forecast_last_updated_at: z
      .string()
      .meta({
        description: "When the user's forecast was last updated.",
        examples: ['2015-07-02T22:14:49Z'],
      })
      .exactOptional(),
    forecast_needs_recalculate: z
      .boolean()
      .meta({
        description: "Whether the user's forecast needs to be recalculated.",
        examples: [true],
      })
      .exactOptional(),
    forecast_start_date: z
      .string()
      .meta({ description: "The date that the user's forecast starts.", examples: ['2015-07-01'] })
      .exactOptional(),
    id: z
      .int()
      .meta({ description: 'The unique identifier of the user.', examples: [42] })
      .exactOptional(),
    is_reviewing_transactions: z
      .boolean()
      .meta({
        description:
          'Whether the user wants to review new transactions, transfer transactions or categorisation.',
        examples: [true],
      })
      .exactOptional(),
    last_activity_at: z
      .string()
      .meta({
        description:
          'When the user last interacted with PocketSmith, via any application or the API.',
        examples: ['2015-07-02T22:14:49Z'],
      })
      .exactOptional(),
    last_logged_in_at: z
      .string()
      .meta({
        description: 'When the user last logged into PocketSmith.',
        examples: ['2015-07-02T22:14:49Z'],
      })
      .exactOptional(),
    login: z
      .string()
      .meta({ description: "The user's username.", examples: ['sampleuser69'] })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'The full name of the user, although not all users will have a name set.',
        examples: ['Foo Barrington'],
      })
      .exactOptional(),
    time_zone: z
      .string()
      .meta({ description: "The user's time zone.", examples: ['Auckland'] })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({ description: 'When the user was last updated.', examples: ['2015-07-02T22:14:49Z'] })
      .exactOptional(),
    using_multiple_currencies: z
      .boolean()
      .meta({
        description: 'Whether the user has multiple currencies in use across their account.',
        examples: [true],
      })
      .exactOptional(),
    week_start_day: z
      .int()
      .meta({
        description:
          'The day of the week the user wishes their calendars to start on. A number between 0 and 6, where 0 is Sunday and 6 is Saturday.',
        examples: [1],
      })
      .exactOptional(),
  })
  .meta({ ref: 'User' })

export type User = z.infer<typeof UserSchema>

export const EventIdParamsSchema = resolver(z.string())
export const ScenarioIdParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const UserIdParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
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
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
  description: 'Bad Request',
}
export const _403Response = {
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
  description: 'Not Allowed',
}
export const _404Response = {
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
  description: 'Not Found',
}
export const _409Response = {
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
  description: 'Conflict',
}
export const _422Response = {
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
  description: 'Validation Error',
}
