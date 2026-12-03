import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const ScenarioSchema = Schema.Struct({
  achieve_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'For goals, the date that they should be achieved by.' }),
  ),
  closing_balance: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The closing balance of the scenario.',
      jsonSchemaExamples: [5431.2],
    }),
  ),
  closing_balance_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date of the closing balance.',
      jsonSchemaExamples: ['2018-02-27'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'When the scenario was created.',
      jsonSchemaExamples: ['2015-04-21T22:42:22Z'],
    }),
  ),
  current_balance: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The current balance of the scenario.',
      jsonSchemaExamples: [5431.2],
    }),
  ),
  current_balance_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date of the current balance.',
      jsonSchemaExamples: ['2018-02-27'],
    }),
  ),
  current_balance_exchange_rate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The exchange rate between the scenario's currency and the user's base currency, when different. If the currencies are the same, null is returned.",
      jsonSchemaExamples: [1.5],
    }),
  ),
  current_balance_in_base_currency: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The current balance of the scenario in the user's base currency.",
      jsonSchemaExamples: [8146.8],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A short description of what the scenario is modelling.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The unique identifier of the scenario.',
      jsonSchemaExamples: [42],
    }),
  ),
  interest_rate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The amount of interest to apply to the balance. Will apply periodically depending on what `interest_rate_repeat_id` is set to.',
      jsonSchemaExamples: [2.4],
    }),
  ),
  interest_rate_repeat_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'A number representing how often the interest should be applied. 0 is used for no interest, 2 is weekly, 3 is fortnightly, 4 is monthly, 5 is yearly and 7 for quarterly.',
      jsonSchemaExamples: [4],
    }),
  ),
  'maximum-value': Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [42] })),
  'minimum-value': Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [4000] })),
  safe_balance: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The current safe balance in the user's base currency, if safe balance is activated on the account associated with the scenario. If safe balance is not activated, then null is returned.",
      jsonSchemaExamples: [5431.2],
    }),
  ),
  safe_balance_in_base_currency: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The current safe balance in the user's base currency, if safe balance is activated on the account associated with the scenario. If safe balance is not available, then null is returned.",
      jsonSchemaExamples: [8146.8],
    }),
  ),
  starting_balance: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The starting balance of the scenario.',
      jsonSchemaExamples: [2450],
    }),
  ),
  starting_balance_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date of the starting balance.',
      jsonSchemaExamples: ['2018-02-27'],
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The title of the scenario.',
      jsonSchemaExamples: ['Wedding'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['no-interest', 'savings', 'debt']).annotate({
      description: 'The type of the scenario.',
      jsonSchemaExamples: ['no-interest'],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'When the scenario was last updated.',
      jsonSchemaExamples: ['2015-04-21T22:42:22Z'],
    }),
  ),
}).annotate({ identifier: 'Scenario' })

export type Scenario = Schema.Schema.Type<typeof ScenarioSchema>

export const InstitutionSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'When the institution was created.',
      jsonSchemaExamples: ['2015-04-21T22:42:22Z'],
    }),
  ),
  currency_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The currency code of the institution.',
      jsonSchemaExamples: ['NZD'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The unique identifier of the institution.',
      jsonSchemaExamples: [57],
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The title of the institution.',
      jsonSchemaExamples: ['Bank of Foo'],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'When the institution was last updated.',
      jsonSchemaExamples: ['2015-04-21T22:42:22Z'],
    }),
  ),
}).annotate({ identifier: 'Institution' })

export type Institution = Schema.Schema.Type<typeof InstitutionSchema>

export const TransactionAccountSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['2015-03-17T02:42:10Z'] }),
  ),
  currency_code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The currency that the account is in. This is determined by the account that the transaction account belongs to.',
      jsonSchemaExamples: ['NZD'],
    }),
  ),
  current_balance: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2694.39] })),
  current_balance_date: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['2015-07-03'] }),
  ),
  current_balance_exchange_rate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The exchange rate between the transaction account's currency and the user's base currency, when different. If the currencies are the same, null is returned.",
      jsonSchemaExamples: [1.5],
    }),
  ),
  current_balance_in_base_currency: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The current balance of the transaction account in the user's base currency.",
      jsonSchemaExamples: [4041.59],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [96027] }),
  ),
  institution: Schema.optionalKey(InstitutionSchema),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Sample Credit'] })),
  number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ASBCRD44554'] })),
  safe_balance: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The current safe balance, if safe balance is activated and available for the transaction account. If safe balance is not available, then null is returned.',
      jsonSchemaExamples: [2694.39],
    }),
  ),
  safe_balance_in_base_currency: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The current safe balance in the user's base currency, if safe balance is activated and available for the transaction account. If safe balance is not available, then null is returned.",
      jsonSchemaExamples: [4041.59],
    }),
  ),
  starting_balance: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [3547.45] })),
  starting_balance_date: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['2015-03-15'] }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description: 'The type of the transaction account.',
      jsonSchemaExamples: ['bank'],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['2015-07-02T22:14:49Z'] }),
  ),
}).annotate({ identifier: 'TransactionAccount' })

export type TransactionAccount = Schema.Schema.Type<typeof TransactionAccountSchema>

export const AccountSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'When the account was created.',
      jsonSchemaExamples: ['2018-02-27'],
    }),
  ),
  currency_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The currency code for the account.',
      jsonSchemaExamples: ['NZD'],
    }),
  ),
  current_balance: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The current balance of the account.',
      jsonSchemaExamples: [2694.39],
    }),
  ),
  current_balance_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date of the current balance.',
      jsonSchemaExamples: ['2018-02-27'],
    }),
  ),
  current_balance_exchange_rate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The exchange rate between the account's currency and the user's base currency, when different. If the currencies are the same, null is returned.",
      jsonSchemaExamples: [1.5],
    }),
  ),
  current_balance_in_base_currency: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The current balance of the account in the user's base currency.",
      jsonSchemaExamples: [4041.59],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The unique identifier of the account.',
      jsonSchemaExamples: [42],
    }),
  ),
  is_net_worth: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the account is a net worth asset.',
      jsonSchemaExamples: [false],
    }),
  ),
  primary_scenario: Schema.optionalKey(ScenarioSchema),
  primary_transaction_account: Schema.optionalKey(TransactionAccountSchema),
  safe_balance: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The current safe balance, if safe balance is activated on the account. If safe balance is not activated, then null is returned.',
      jsonSchemaExamples: [2694.39],
    }),
  ),
  safe_balance_in_base_currency: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The current safe balance in the user's base currency, if safe balance is activated on the account. If safe balance is not activated, then null is returned.",
      jsonSchemaExamples: [4041.59],
    }),
  ),
  scenarios: Schema.optionalKey(
    Schema.Array(ScenarioSchema).annotate({
      description: 'All scenarios that compose the account, including the primary.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The title of the account.',
      jsonSchemaExamples: ['Bank of Foo'],
    }),
  ),
  transaction_accounts: Schema.optionalKey(
    Schema.Array(TransactionAccountSchema).annotate({
      description: 'All transaction accounts that compose the account, including the primary.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The type of the account.', jsonSchemaExamples: ['bank'] }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'When the account was last updated.',
      jsonSchemaExamples: ['2018-02-27'],
    }),
  ),
}).annotate({ identifier: 'Account' })

export type Account = Schema.Schema.Type<typeof AccountSchema>

export const AttachmentSchema = Schema.Struct({
  content_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content type of the attachment.',
      jsonSchemaExamples: ['image/png'],
    }),
  ),
  content_type_meta: Schema.optionalKey(
    Schema.Struct({
      description: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The content type description of the attachment.',
          jsonSchemaExamples: ['PNG image'],
        }),
      ),
      extension: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The extension type of the attachment.',
          jsonSchemaExamples: ['png'],
        }),
      ),
      title: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The content type title of the attachment.',
          jsonSchemaExamples: ['PNG'],
        }),
      ),
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'When the attachment was created.',
      jsonSchemaExamples: ['2015-08-16T02:17:02Z'],
    }),
  ),
  file_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The file name of the attachment.',
      jsonSchemaExamples: ['taxi.png'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The unique identifier of the attachment',
      jsonSchemaExamples: [42],
    }),
  ),
  original_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The url of the attachment.',
      jsonSchemaExamples: ['https://image.com/image.png'],
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The title of the attachment. If blank or not provided, the title will be derived from the file name.',
      jsonSchemaExamples: ['Invoice for taxi'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of attachment.',
      jsonSchemaExamples: ['image'],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'When the attachment was last updated.',
      jsonSchemaExamples: ['2015-08-16T02:17:02Z'],
    }),
  ),
  variants: Schema.optionalKey(
    Schema.Struct({
      large_url: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The url of the large version of the attachment.',
          jsonSchemaExamples: ['https://image.com/image.png'],
        }),
      ),
      thumb_url: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The url of the thumb version of the attachment.',
          jsonSchemaExamples: ['https://image.com/image.png'],
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'Attachment' })

export type Attachment = Schema.Schema.Type<typeof AttachmentSchema>

export const PeriodSchema = Schema.Struct({
  actual_amount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The sum of all actuals (transactions) in the period.',
      jsonSchemaExamples: [-42.3],
    }),
  ),
  currency_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The currency of the period.',
      jsonSchemaExamples: ['nzd'],
    }),
  ),
  current: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether this period is current, such that the current date (in the user's time zone) falls within the date range.",
      jsonSchemaExamples: [true],
    }),
  ),
  end_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The end date of the period.',
      jsonSchemaExamples: ['2016-11-30'],
    }),
  ),
  forecast_amount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The sum of all forecast sources (budget events) in the period, for comparison against the actual amount.',
      jsonSchemaExamples: [-60],
    }),
  ),
  over_budget: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the budget has been exceeded in the period.',
      jsonSchemaExamples: [false],
    }),
  ),
  over_by: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'How much the budget has been exceeded by in the period.',
      jsonSchemaExamples: [0],
    }),
  ),
  percentage_used: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The percentage of the budget that has been used in the period.',
      jsonSchemaExamples: [70.5],
    }),
  ),
  refund_amount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'This attribute tracks the amount that has been refunded or deducted to the actual amount. When a category is set to "always expense", any credit transactions are treated as refunds and when set to "always income", any debit transactions are treated as deductions.',
      jsonSchemaExamples: [5.6],
    }),
  ),
  start_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The start date of the period.',
      jsonSchemaExamples: ['2016-11-01'],
    }),
  ),
  under_budget: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the budget has not been exceeded in the period.',
      jsonSchemaExamples: [true],
    }),
  ),
  under_by: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'How much there is left in the budget for the period.',
      jsonSchemaExamples: [17.7],
    }),
  ),
}).annotate({ identifier: 'Period' })

export type Period = Schema.Schema.Type<typeof PeriodSchema>

export const BudgetAnalysisSchema = Schema.Struct({
  average_actual_amount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The average actual (transactions) amount across all periods.',
      jsonSchemaExamples: [-42.3],
    }),
  ),
  average_forecast_amount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The average budgeted amount across all periods.',
      jsonSchemaExamples: [-60],
    }),
  ),
  currency_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The currency of the budget analysis.',
      jsonSchemaExamples: ['nzd'],
    }),
  ),
  end_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The end date of the budget analysis.',
      jsonSchemaExamples: ['2016-11-30'],
    }),
  ),
  periods: Schema.optionalKey(
    Schema.Array(PeriodSchema).annotate({
      description: 'The period analyses that this budget analysis comprises.',
    }),
  ),
  start_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The start date of the budget analysis.',
      jsonSchemaExamples: ['2016-11-01'],
    }),
  ),
  total_actual_amount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The total actual (transactions) amount across all periods.',
      jsonSchemaExamples: [-42.3],
    }),
  ),
  total_forecast_amount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The total budgeted amount across all periods.',
      jsonSchemaExamples: [-60],
    }),
  ),
  total_over_by: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The total amount the budget was exceeded across all periods.',
      jsonSchemaExamples: [0],
    }),
  ),
  total_under_by: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The total amount the budget was under by across all periods.',
      jsonSchemaExamples: [17.7],
    }),
  ),
}).annotate({ identifier: 'BudgetAnalysis' })

export type BudgetAnalysis = Schema.Schema.Type<typeof BudgetAnalysisSchema>

type CategoryType = {
  children?: readonly CategoryType[]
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

export const CategorySchema: Schema.Codec<CategoryType, unknown> = Schema.Struct({
  children: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => CategorySchema)).annotate({
      description: "The category's child categories.",
    }),
  ),
  colour: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The colour for the category.',
      jsonSchemaExamples: ['#00ff00'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'When the category was created.',
      jsonSchemaExamples: ['2015-08-16T02:17:02Z'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The unique identifier of the category.',
      jsonSchemaExamples: [1438154],
    }),
  ),
  is_bill: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the category is a bill category. A bill category is when budgeted amounts are normally spent at once, instead of spread across a budgeting period. This category will be included in the bill reminder email when set to true.',
      jsonSchemaExamples: [true],
    }),
  ),
  is_transfer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this category has been marked as a transfer category.',
      jsonSchemaExamples: [false],
    }),
  ),
  parent_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The unique identifier of the parent category of this category, or null if this category has no parent (i.e. is a top-level category)',
      jsonSchemaExamples: [42],
    }),
  ),
  refund_behaviour: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['debits_are_deductions', 'credits_are_refunds'])).annotate({
      description: "How the category's refunds or deductions should be reported on.",
      jsonSchemaExamples: ['credits_are_refunds'],
    }),
  ),
  roll_up: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether the category's budget is rolled up into its parent category, if a parent category is present.",
      jsonSchemaExamples: [false],
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The title of the category.',
      jsonSchemaExamples: ['Beer'],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'When the category was last updated.',
      jsonSchemaExamples: ['2015-08-16T02:17:02Z'],
    }),
  ),
}).annotate({ identifier: 'Category' })

export type Category = Schema.Schema.Type<typeof CategorySchema>

export const BudgetAnalysisPackageSchema = Schema.Struct({
  category: Schema.optionalKey(CategorySchema),
  expense: Schema.optionalKey(BudgetAnalysisSchema),
  income: Schema.optionalKey(BudgetAnalysisSchema),
  is_transfer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the expense budget analysis looks like a transfer to the income budget analysis, based on a number of heuristics.',
      jsonSchemaExamples: [false],
    }),
  ),
}).annotate({ identifier: 'BudgetAnalysisPackage' })

export type BudgetAnalysisPackage = Schema.Schema.Type<typeof BudgetAnalysisPackageSchema>

export const CategoryRuleSchema = Schema.Struct({
  category: Schema.optionalKey(CategorySchema),
  created_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'When the category rule was created.',
      jsonSchemaExamples: ['2019-07-09T10:06:02Z'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The unique identifier of the category rule.',
      jsonSchemaExamples: [1438154],
    }),
  ),
  payee_matches: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The keyword/s to match the transactions payees.',
      jsonSchemaExamples: ['Countdown'],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'When the category rule was last updated.',
      jsonSchemaExamples: ['2019-07-09T10:06:02Z'],
    }),
  ),
}).annotate({ identifier: 'CategoryRule' })

export type CategoryRule = Schema.Schema.Type<typeof CategoryRuleSchema>

export const CurrencySeparatorsSchema = Schema.Struct({
  major: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The separator used in the major unit.',
      jsonSchemaExamples: [','],
    }),
  ),
  minor: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The seperator used for the minor unit.',
      jsonSchemaExamples: ['.'],
    }),
  ),
}).annotate({ identifier: 'CurrencySeparators' })

export type CurrencySeparators = Schema.Schema.Type<typeof CurrencySeparatorsSchema>

export const CurrencySchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ISO 4217 or unofficial currency code.',
      jsonSchemaExamples: ['nzd'],
    }),
  ),
  minor_unit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of digits after the minor unit separator.',
      jsonSchemaExamples: [2],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the currency.',
      jsonSchemaExamples: ['New Zealand Dollar'],
    }),
  ),
  separators: Schema.optionalKey(CurrencySeparatorsSchema),
  symbol: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The symbol of the currency.',
      jsonSchemaExamples: ['$'],
    }),
  ),
}).annotate({ identifier: 'Currency' })

export type Currency = Schema.Schema.Type<typeof CurrencySchema>

export const ErrorSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A message describing the error that occurred.',
      jsonSchemaExamples: ['A message describing the error that occurred.'],
    }),
  ),
}).annotate({ identifier: 'Error' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const EventSchema = Schema.Struct({
  amount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The amount of the event.',
      jsonSchemaExamples: [250.5],
    }),
  ),
  amount_in_base_currency: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The amount of the event in the user's base currency.",
      jsonSchemaExamples: [375.75],
    }),
  ),
  category: Schema.optionalKey(CategorySchema),
  colour: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The CSS hex-style colour of the event.',
      jsonSchemaExamples: ['#F63737'],
    }),
  ),
  currency_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The currency code of the event.',
      jsonSchemaExamples: ['nzd'],
    }),
  ),
  date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date of the event.',
      jsonSchemaExamples: ['2020-10-27'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the event.',
      jsonSchemaExamples: ['42-1601942400'],
    }),
  ),
  infinite_series: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the event repeats and does not have an end date.',
      jsonSchemaExamples: [true],
    }),
  ),
  note: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The note of the event.',
      jsonSchemaExamples: ['Buy more beer every Friday from the local brewery.'],
    }),
  ),
  repeat_interval: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The repeat interval of how often the event takes place.',
      jsonSchemaExamples: [1],
    }),
  ),
  repeat_type: Schema.optionalKey(
    Schema.Literals([
      'once',
      'daily',
      'weekly',
      'fortnightly',
      'monthly',
      'yearly',
      'each weekday',
    ]).annotate({ description: 'The repeat type of the event.', jsonSchemaExamples: ['weekly'] }),
  ),
  scenario: Schema.optionalKey(ScenarioSchema),
  series_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The unique identifier of the series that the event belongs to.',
      jsonSchemaExamples: [42],
    }),
  ),
  series_start_id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier of the series followed by the series's start date.",
      jsonSchemaExamples: ['42-1593993600'],
    }),
  ),
}).annotate({ identifier: 'Event' })

export type Event = Schema.Schema.Type<typeof EventSchema>

export const SavedSearchSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'When the saved search was created.',
      jsonSchemaExamples: ['2015-08-16T02:17:02Z'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The unique identifier of the saved search.',
      jsonSchemaExamples: [42],
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The title of the saved search.',
      jsonSchemaExamples: ['Craft beer'],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'When the saved search was last updated.',
      jsonSchemaExamples: ['2015-08-16T02:17:02Z'],
    }),
  ),
}).annotate({ identifier: 'SavedSearch' })

export type SavedSearch = Schema.Schema.Type<typeof SavedSearchSchema>

export const TimeZoneSchema = Schema.Struct({
  abbreviation: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The abbreviation of the time zone.',
      jsonSchemaExamples: ['NZDT'],
    }),
  ),
  formatted_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The formatted name of the time zone.',
      jsonSchemaExamples: ['(GMT+13:00) Auckland'],
    }),
  ),
  formatted_offset: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The formatted offset of the time zone.',
      jsonSchemaExamples: ['+13:00'],
    }),
  ),
  identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The tz database name of the time zone.',
      jsonSchemaExamples: ['Pacific/Auckland'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the time zone.',
      jsonSchemaExamples: ['Auckland'],
    }),
  ),
  utc_offset: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: "The time zone's UTC offset in seconds.",
      jsonSchemaExamples: [46800],
    }),
  ),
}).annotate({ identifier: 'TimeZone' })

export type TimeZone = Schema.Schema.Type<typeof TimeZoneSchema>

export const TransactionSchema = Schema.Struct({
  amount: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [34.6] })),
  amount_in_base_currency: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The amount of the transaction in the user's base currency.",
      jsonSchemaExamples: [51.9],
    }),
  ),
  category: Schema.optionalKey(CategorySchema),
  cheque_number: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['503113643691'] }),
  ),
  closing_balance: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The closing balance of the account at the transaction.',
      jsonSchemaExamples: [4312.32],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'When the transaction was created.',
      jsonSchemaExamples: ['2018-02-27T22:42:22Z'],
    }),
  ),
  date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date the transaction took place.',
      jsonSchemaExamples: ['2018-02-27'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The unique identifier of the transaction.',
      jsonSchemaExamples: [42],
    }),
  ),
  is_transfer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the transaction is a transfer.',
      jsonSchemaExamples: [false],
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['foo', 'bar', 'baz']] }),
  ),
  memo: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['An example memo'] })),
  needs_review: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the transaction needs to be reviewed.',
      jsonSchemaExamples: [true],
    }),
  ),
  note: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['I spent way too much on cheese here'] }),
  ),
  original_payee: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The payee the transaction was created with.',
      jsonSchemaExamples: ['CARD4083ST MARTINS NEW WORLD CHRISTCHURCH'],
    }),
  ),
  payee: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The payee/merchant of the transaction.',
      jsonSchemaExamples: ['St Martins New World'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['pending', 'posted']).annotate({
      description:
        'The status of the transaction. Pending transactions are temporary and may be superseded later by their posted counterparts, which are permanent.',
    }),
  ),
  transaction_account: Schema.optionalKey(TransactionAccountSchema),
  type: Schema.optionalKey(
    Schema.Literals(['debit', 'credit']).annotate({
      description: 'Whether the transaction is a debit or a credit',
      jsonSchemaExamples: ['credit'],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'When the transaction was last updated.',
      jsonSchemaExamples: ['2018-02-27T22:42:22Z'],
    }),
  ),
  upload_source: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Where the transaction came from.',
      jsonSchemaExamples: ['file'],
    }),
  ),
}).annotate({ identifier: 'Transaction' })

export type Transaction = Schema.Schema.Type<typeof TransactionSchema>

export const UserSchema = Schema.Struct({
  always_show_base_currency: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the user wants to see all accounts in their base currency instead of the native account currency.',
      jsonSchemaExamples: [false],
    }),
  ),
  available_accounts: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: "The user's total number of available accounts.",
      jsonSchemaExamples: [3],
    }),
  ),
  available_budgets: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: "The user's total number of available budgets.",
      jsonSchemaExamples: [3],
    }),
  ),
  avatar_url: Schema.optionalKey(
    Schema.String.annotate({
      description: "The URL to the user's avatar.",
      jsonSchemaExamples: ['https://image.com/image.png'],
    }),
  ),
  base_currency_code: Schema.optionalKey(
    Schema.String.annotate({
      description: "The user's base currency.",
      jsonSchemaExamples: ['NZD'],
    }),
  ),
  beta_user: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the user has opted in to beta features.',
      jsonSchemaExamples: [true],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'When the user signed up.',
      jsonSchemaExamples: ['2015-07-02T22:14:49Z'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: "The user's email address.",
      jsonSchemaExamples: ['user69@sample.com'],
    }),
  ),
  forecast_defer_recalculate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether the user's forecast recalculation should be deferred.",
      jsonSchemaExamples: [false],
    }),
  ),
  forecast_end_date: Schema.optionalKey(
    Schema.String.annotate({
      description: "The date that the user's forecast ends.",
      jsonSchemaExamples: ['2015-07-15'],
    }),
  ),
  forecast_last_accessed_at: Schema.optionalKey(
    Schema.String.annotate({
      description: "When the user's forecast was last accessed.",
      jsonSchemaExamples: ['2015-07-02T22:14:49Z'],
    }),
  ),
  forecast_last_updated_at: Schema.optionalKey(
    Schema.String.annotate({
      description: "When the user's forecast was last updated.",
      jsonSchemaExamples: ['2015-07-02T22:14:49Z'],
    }),
  ),
  forecast_needs_recalculate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether the user's forecast needs to be recalculated.",
      jsonSchemaExamples: [true],
    }),
  ),
  forecast_start_date: Schema.optionalKey(
    Schema.String.annotate({
      description: "The date that the user's forecast starts.",
      jsonSchemaExamples: ['2015-07-01'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The unique identifier of the user.',
      jsonSchemaExamples: [42],
    }),
  ),
  is_reviewing_transactions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the user wants to review new transactions, transfer transactions or categorisation.',
      jsonSchemaExamples: [true],
    }),
  ),
  last_activity_at: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'When the user last interacted with PocketSmith, via any application or the API.',
      jsonSchemaExamples: ['2015-07-02T22:14:49Z'],
    }),
  ),
  last_logged_in_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'When the user last logged into PocketSmith.',
      jsonSchemaExamples: ['2015-07-02T22:14:49Z'],
    }),
  ),
  login: Schema.optionalKey(
    Schema.String.annotate({
      description: "The user's username.",
      jsonSchemaExamples: ['sampleuser69'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The full name of the user, although not all users will have a name set.',
      jsonSchemaExamples: ['Foo Barrington'],
    }),
  ),
  time_zone: Schema.optionalKey(
    Schema.String.annotate({
      description: "The user's time zone.",
      jsonSchemaExamples: ['Auckland'],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'When the user was last updated.',
      jsonSchemaExamples: ['2015-07-02T22:14:49Z'],
    }),
  ),
  using_multiple_currencies: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the user has multiple currencies in use across their account.',
      jsonSchemaExamples: [true],
    }),
  ),
  week_start_day: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The day of the week the user wishes their calendars to start on. A number between 0 and 6, where 0 is Sunday and 6 is Saturday.',
      jsonSchemaExamples: [1],
    }),
  ),
}).annotate({ identifier: 'User' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const EventIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ScenarioIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt()),
  ),
)
export const UserIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt()),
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
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
  description: 'Bad Request',
}
export const _403Response = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
  description: 'Not Allowed',
}
export const _404Response = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
  description: 'Not Found',
}
export const _409Response = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
  description: 'Conflict',
}
export const _422Response = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
  description: 'Validation Error',
}
