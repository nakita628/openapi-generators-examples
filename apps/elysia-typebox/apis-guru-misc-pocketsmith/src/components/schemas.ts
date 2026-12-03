import { t } from 'elysia'

export const ScenarioSchema = t.Object({
  achieve_date: t.Optional(
    t.String({ description: 'For goals, the date that they should be achieved by.' }),
  ),
  closing_balance: t.Optional(
    t.Number({ example: 5431.2, description: 'The closing balance of the scenario.' }),
  ),
  closing_balance_date: t.Optional(
    t.String({ example: '2018-02-27', description: 'The date of the closing balance.' }),
  ),
  created_at: t.Optional(
    t.String({ example: '2015-04-21T22:42:22Z', description: 'When the scenario was created.' }),
  ),
  current_balance: t.Optional(
    t.Number({ example: 5431.2, description: 'The current balance of the scenario.' }),
  ),
  current_balance_date: t.Optional(
    t.String({ example: '2018-02-27', description: 'The date of the current balance.' }),
  ),
  current_balance_exchange_rate: t.Optional(
    t.Number({
      example: 1.5,
      description:
        "The exchange rate between the scenario's currency and the user's base currency, when different. If the currencies are the same, null is returned.",
    }),
  ),
  current_balance_in_base_currency: t.Optional(
    t.Number({
      example: 8146.8,
      description: "The current balance of the scenario in the user's base currency.",
    }),
  ),
  description: t.Optional(
    t.String({ description: 'A short description of what the scenario is modelling.' }),
  ),
  id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 42,
      description: 'The unique identifier of the scenario.',
    }),
  ),
  interest_rate: t.Optional(
    t.Number({
      example: 2.4,
      description:
        'The amount of interest to apply to the balance. Will apply periodically depending on what `interest_rate_repeat_id` is set to.',
    }),
  ),
  interest_rate_repeat_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 4,
      description:
        'A number representing how often the interest should be applied. 0 is used for no interest, 2 is weekly, 3 is fortnightly, 4 is monthly, 5 is yearly and 7 for quarterly.',
    }),
  ),
  'maximum-value': t.Optional(t.Number({ example: 42 })),
  'minimum-value': t.Optional(t.Number({ example: 4000 })),
  safe_balance: t.Optional(
    t.Number({
      example: 5431.2,
      description:
        "The current safe balance in the user's base currency, if safe balance is activated on the account associated with the scenario. If safe balance is not activated, then null is returned.",
    }),
  ),
  safe_balance_in_base_currency: t.Optional(
    t.Number({
      example: 8146.8,
      description:
        "The current safe balance in the user's base currency, if safe balance is activated on the account associated with the scenario. If safe balance is not available, then null is returned.",
    }),
  ),
  starting_balance: t.Optional(
    t.Number({ example: 2450, description: 'The starting balance of the scenario.' }),
  ),
  starting_balance_date: t.Optional(
    t.String({ example: '2018-02-27', description: 'The date of the starting balance.' }),
  ),
  title: t.Optional(t.String({ example: 'Wedding', description: 'The title of the scenario.' })),
  type: t.Optional(
    t.UnionEnum(['no-interest', 'savings', 'debt'], {
      example: 'no-interest',
      description: 'The type of the scenario.',
      default: undefined,
    }),
  ),
  updated_at: t.Optional(
    t.String({
      example: '2015-04-21T22:42:22Z',
      description: 'When the scenario was last updated.',
    }),
  ),
})

export const InstitutionSchema = t.Object({
  created_at: t.Optional(
    t.String({ example: '2015-04-21T22:42:22Z', description: 'When the institution was created.' }),
  ),
  currency_code: t.Optional(
    t.String({ example: 'NZD', description: 'The currency code of the institution.' }),
  ),
  id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 57,
      description: 'The unique identifier of the institution.',
    }),
  ),
  title: t.Optional(
    t.String({ example: 'Bank of Foo', description: 'The title of the institution.' }),
  ),
  updated_at: t.Optional(
    t.String({
      example: '2015-04-21T22:42:22Z',
      description: 'When the institution was last updated.',
    }),
  ),
})

export const TransactionAccountSchema = t.Object({
  created_at: t.Optional(t.String({ example: '2015-03-17T02:42:10Z' })),
  currency_code: t.Optional(
    t.String({
      example: 'NZD',
      description:
        'The currency that the account is in. This is determined by the account that the transaction account belongs to.',
    }),
  ),
  current_balance: t.Optional(t.Number({ example: 2694.39 })),
  current_balance_date: t.Optional(t.String({ example: '2015-07-03' })),
  current_balance_exchange_rate: t.Optional(
    t.Number({
      example: 1.5,
      description:
        "The exchange rate between the transaction account's currency and the user's base currency, when different. If the currencies are the same, null is returned.",
    }),
  ),
  current_balance_in_base_currency: t.Optional(
    t.Number({
      example: 4041.59,
      description: "The current balance of the transaction account in the user's base currency.",
    }),
  ),
  id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 96027 })),
  institution: t.Optional(InstitutionSchema),
  name: t.Optional(t.String({ example: 'Sample Credit' })),
  number: t.Optional(t.String({ example: 'ASBCRD44554' })),
  safe_balance: t.Optional(
    t.Number({
      example: 2694.39,
      description:
        'The current safe balance, if safe balance is activated and available for the transaction account. If safe balance is not available, then null is returned.',
    }),
  ),
  safe_balance_in_base_currency: t.Optional(
    t.Number({
      example: 4041.59,
      description:
        "The current safe balance in the user's base currency, if safe balance is activated and available for the transaction account. If safe balance is not available, then null is returned.",
    }),
  ),
  starting_balance: t.Optional(t.Number({ example: 3547.45 })),
  starting_balance_date: t.Optional(t.String({ example: '2015-03-15' })),
  type: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { example: 'bank', description: 'The type of the transaction account.', default: undefined },
    ),
  ),
  updated_at: t.Optional(t.String({ example: '2015-07-02T22:14:49Z' })),
})

export const AccountSchema = t.Object({
  created_at: t.Optional(
    t.String({ example: '2018-02-27', description: 'When the account was created.' }),
  ),
  currency_code: t.Optional(
    t.String({ example: 'NZD', description: 'The currency code for the account.' }),
  ),
  current_balance: t.Optional(
    t.Number({ example: 2694.39, description: 'The current balance of the account.' }),
  ),
  current_balance_date: t.Optional(
    t.String({ example: '2018-02-27', description: 'The date of the current balance.' }),
  ),
  current_balance_exchange_rate: t.Optional(
    t.Number({
      example: 1.5,
      description:
        "The exchange rate between the account's currency and the user's base currency, when different. If the currencies are the same, null is returned.",
    }),
  ),
  current_balance_in_base_currency: t.Optional(
    t.Number({
      example: 4041.59,
      description: "The current balance of the account in the user's base currency.",
    }),
  ),
  id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 42,
      description: 'The unique identifier of the account.',
    }),
  ),
  is_net_worth: t.Optional(
    t.Boolean({ example: false, description: 'Whether the account is a net worth asset.' }),
  ),
  primary_scenario: t.Optional(ScenarioSchema),
  primary_transaction_account: t.Optional(TransactionAccountSchema),
  safe_balance: t.Optional(
    t.Number({
      example: 2694.39,
      description:
        'The current safe balance, if safe balance is activated on the account. If safe balance is not activated, then null is returned.',
    }),
  ),
  safe_balance_in_base_currency: t.Optional(
    t.Number({
      example: 4041.59,
      description:
        "The current safe balance in the user's base currency, if safe balance is activated on the account. If safe balance is not activated, then null is returned.",
    }),
  ),
  scenarios: t.Optional(
    t.Array(ScenarioSchema, {
      description: 'All scenarios that compose the account, including the primary.',
    }),
  ),
  title: t.Optional(t.String({ example: 'Bank of Foo', description: 'The title of the account.' })),
  transaction_accounts: t.Optional(
    t.Array(TransactionAccountSchema, {
      description: 'All transaction accounts that compose the account, including the primary.',
    }),
  ),
  type: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { example: 'bank', description: 'The type of the account.', default: undefined },
    ),
  ),
  updated_at: t.Optional(
    t.String({ example: '2018-02-27', description: 'When the account was last updated.' }),
  ),
})

export const AttachmentSchema = t.Object({
  content_type: t.Optional(
    t.String({ example: 'image/png', description: 'The content type of the attachment.' }),
  ),
  content_type_meta: t.Optional(
    t.Object({
      description: t.Optional(
        t.String({
          example: 'PNG image',
          description: 'The content type description of the attachment.',
        }),
      ),
      extension: t.Optional(
        t.String({ example: 'png', description: 'The extension type of the attachment.' }),
      ),
      title: t.Optional(
        t.String({ example: 'PNG', description: 'The content type title of the attachment.' }),
      ),
    }),
  ),
  created_at: t.Optional(
    t.String({ example: '2015-08-16T02:17:02Z', description: 'When the attachment was created.' }),
  ),
  file_name: t.Optional(
    t.String({ example: 'taxi.png', description: 'The file name of the attachment.' }),
  ),
  id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 42,
      description: 'The unique identifier of the attachment',
    }),
  ),
  original_url: t.Optional(
    t.String({ example: 'https://image.com/image.png', description: 'The url of the attachment.' }),
  ),
  title: t.Optional(
    t.String({
      example: 'Invoice for taxi',
      description:
        'The title of the attachment. If blank or not provided, the title will be derived from the file name.',
    }),
  ),
  type: t.Optional(t.String({ example: 'image', description: 'The type of attachment.' })),
  updated_at: t.Optional(
    t.String({
      example: '2015-08-16T02:17:02Z',
      description: 'When the attachment was last updated.',
    }),
  ),
  variants: t.Optional(
    t.Object({
      large_url: t.Optional(
        t.String({
          example: 'https://image.com/image.png',
          description: 'The url of the large version of the attachment.',
        }),
      ),
      thumb_url: t.Optional(
        t.String({
          example: 'https://image.com/image.png',
          description: 'The url of the thumb version of the attachment.',
        }),
      ),
    }),
  ),
})

export const PeriodSchema = t.Object({
  actual_amount: t.Optional(
    t.Number({
      example: -42.3,
      description: 'The sum of all actuals (transactions) in the period.',
    }),
  ),
  currency_code: t.Optional(
    t.String({ example: 'nzd', description: 'The currency of the period.' }),
  ),
  current: t.Optional(
    t.Boolean({
      example: true,
      description:
        "Whether this period is current, such that the current date (in the user's time zone) falls within the date range.",
    }),
  ),
  end_date: t.Optional(
    t.String({ example: '2016-11-30', description: 'The end date of the period.' }),
  ),
  forecast_amount: t.Optional(
    t.Number({
      example: -60,
      description:
        'The sum of all forecast sources (budget events) in the period, for comparison against the actual amount.',
    }),
  ),
  over_budget: t.Optional(
    t.Boolean({
      example: false,
      description: 'Whether the budget has been exceeded in the period.',
    }),
  ),
  over_by: t.Optional(
    t.Number({
      example: 0,
      description: 'How much the budget has been exceeded by in the period.',
    }),
  ),
  percentage_used: t.Optional(
    t.Number({
      example: 70.5,
      description: 'The percentage of the budget that has been used in the period.',
    }),
  ),
  refund_amount: t.Optional(
    t.Number({
      example: 5.6,
      description:
        'This attribute tracks the amount that has been refunded or deducted to the actual amount. When a category is set to "always expense", any credit transactions are treated as refunds and when set to "always income", any debit transactions are treated as deductions.',
    }),
  ),
  start_date: t.Optional(
    t.String({ example: '2016-11-01', description: 'The start date of the period.' }),
  ),
  under_budget: t.Optional(
    t.Boolean({
      example: true,
      description: 'Whether the budget has not been exceeded in the period.',
    }),
  ),
  under_by: t.Optional(
    t.Number({
      example: 17.7,
      description: 'How much there is left in the budget for the period.',
    }),
  ),
})

export const BudgetAnalysisSchema = t.Object({
  average_actual_amount: t.Optional(
    t.Number({
      example: -42.3,
      description: 'The average actual (transactions) amount across all periods.',
    }),
  ),
  average_forecast_amount: t.Optional(
    t.Number({ example: -60, description: 'The average budgeted amount across all periods.' }),
  ),
  currency_code: t.Optional(
    t.String({ example: 'nzd', description: 'The currency of the budget analysis.' }),
  ),
  end_date: t.Optional(
    t.String({ example: '2016-11-30', description: 'The end date of the budget analysis.' }),
  ),
  periods: t.Optional(
    t.Array(PeriodSchema, {
      description: 'The period analyses that this budget analysis comprises.',
    }),
  ),
  start_date: t.Optional(
    t.String({ example: '2016-11-01', description: 'The start date of the budget analysis.' }),
  ),
  total_actual_amount: t.Optional(
    t.Number({
      example: -42.3,
      description: 'The total actual (transactions) amount across all periods.',
    }),
  ),
  total_forecast_amount: t.Optional(
    t.Number({ example: -60, description: 'The total budgeted amount across all periods.' }),
  ),
  total_over_by: t.Optional(
    t.Number({
      example: 0,
      description: 'The total amount the budget was exceeded across all periods.',
    }),
  ),
  total_under_by: t.Optional(
    t.Number({
      example: 17.7,
      description: 'The total amount the budget was under by across all periods.',
    }),
  ),
})

export const CategorySchema = t.Recursive((Self) =>
  t.Object({
    children: t.Optional(t.Array(Self, { description: "The category's child categories." })),
    colour: t.Optional(
      t.String({ example: '#00ff00', description: 'The colour for the category.' }),
    ),
    created_at: t.Optional(
      t.String({ example: '2015-08-16T02:17:02Z', description: 'When the category was created.' }),
    ),
    id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1438154,
        description: 'The unique identifier of the category.',
      }),
    ),
    is_bill: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether the category is a bill category. A bill category is when budgeted amounts are normally spent at once, instead of spread across a budgeting period. This category will be included in the bill reminder email when set to true.',
      }),
    ),
    is_transfer: t.Optional(
      t.Boolean({
        example: false,
        description: 'Whether this category has been marked as a transfer category.',
      }),
    ),
    parent_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 42,
        description:
          'The unique identifier of the parent category of this category, or null if this category has no parent (i.e. is a top-level category)',
      }),
    ),
    refund_behaviour: t.Optional(
      t.Union([
        t.Union([t.Literal('debits_are_deductions'), t.Literal('credits_are_refunds'), t.Null()], {
          example: 'credits_are_refunds',
          description: "How the category's refunds or deductions should be reported on.",
        }),
        t.Null(),
      ]),
    ),
    roll_up: t.Optional(
      t.Boolean({
        example: false,
        description:
          "Whether the category's budget is rolled up into its parent category, if a parent category is present.",
      }),
    ),
    title: t.Optional(t.String({ example: 'Beer', description: 'The title of the category.' })),
    updated_at: t.Optional(
      t.String({
        example: '2015-08-16T02:17:02Z',
        description: 'When the category was last updated.',
      }),
    ),
  }),
)

export const BudgetAnalysisPackageSchema = t.Object({
  category: t.Optional(CategorySchema),
  expense: t.Optional(BudgetAnalysisSchema),
  income: t.Optional(BudgetAnalysisSchema),
  is_transfer: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Whether the expense budget analysis looks like a transfer to the income budget analysis, based on a number of heuristics.',
    }),
  ),
})

export const CategoryRuleSchema = t.Object({
  category: t.Optional(CategorySchema),
  created_at: t.Optional(
    t.String({
      example: '2019-07-09T10:06:02Z',
      description: 'When the category rule was created.',
    }),
  ),
  id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1438154,
      description: 'The unique identifier of the category rule.',
    }),
  ),
  payee_matches: t.Optional(
    t.String({
      example: 'Countdown',
      description: 'The keyword/s to match the transactions payees.',
    }),
  ),
  updated_at: t.Optional(
    t.String({
      example: '2019-07-09T10:06:02Z',
      description: 'When the category rule was last updated.',
    }),
  ),
})

export const CurrencySeparatorsSchema = t.Object({
  major: t.Optional(
    t.String({ example: ',', description: 'The separator used in the major unit.' }),
  ),
  minor: t.Optional(
    t.String({ example: '.', description: 'The seperator used for the minor unit.' }),
  ),
})

export const CurrencySchema = t.Object({
  id: t.Optional(
    t.String({ example: 'nzd', description: 'The ISO 4217 or unofficial currency code.' }),
  ),
  minor_unit: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 2,
      description: 'The number of digits after the minor unit separator.',
    }),
  ),
  name: t.Optional(
    t.String({ example: 'New Zealand Dollar', description: 'The name of the currency.' }),
  ),
  separators: t.Optional(CurrencySeparatorsSchema),
  symbol: t.Optional(t.String({ example: '$', description: 'The symbol of the currency.' })),
})

export const ErrorSchema = t.Object({
  error: t.Optional(
    t.String({
      example: 'A message describing the error that occurred.',
      description: 'A message describing the error that occurred.',
    }),
  ),
})

export const EventSchema = t.Object({
  amount: t.Optional(t.Number({ example: 250.5, description: 'The amount of the event.' })),
  amount_in_base_currency: t.Optional(
    t.Number({
      example: 375.75,
      description: "The amount of the event in the user's base currency.",
    }),
  ),
  category: t.Optional(CategorySchema),
  colour: t.Optional(
    t.String({ example: '#F63737', description: 'The CSS hex-style colour of the event.' }),
  ),
  currency_code: t.Optional(
    t.String({ example: 'nzd', description: 'The currency code of the event.' }),
  ),
  date: t.Optional(t.String({ example: '2020-10-27', description: 'The date of the event.' })),
  id: t.Optional(
    t.String({ example: '42-1601942400', description: 'The unique identifier of the event.' }),
  ),
  infinite_series: t.Optional(
    t.Boolean({
      example: true,
      description: 'Whether the event repeats and does not have an end date.',
    }),
  ),
  note: t.Optional(
    t.String({
      example: 'Buy more beer every Friday from the local brewery.',
      description: 'The note of the event.',
    }),
  ),
  repeat_interval: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The repeat interval of how often the event takes place.',
    }),
  ),
  repeat_type: t.Optional(
    t.UnionEnum(['once', 'daily', 'weekly', 'fortnightly', 'monthly', 'yearly', 'each weekday'], {
      example: 'weekly',
      description: 'The repeat type of the event.',
      default: undefined,
    }),
  ),
  scenario: t.Optional(ScenarioSchema),
  series_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 42,
      description: 'The unique identifier of the series that the event belongs to.',
    }),
  ),
  series_start_id: t.Optional(
    t.String({
      example: '42-1593993600',
      description: "The unique identifier of the series followed by the series's start date.",
    }),
  ),
})

export const SavedSearchSchema = t.Object({
  created_at: t.Optional(
    t.String({
      example: '2015-08-16T02:17:02Z',
      description: 'When the saved search was created.',
    }),
  ),
  id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 42,
      description: 'The unique identifier of the saved search.',
    }),
  ),
  title: t.Optional(
    t.String({ example: 'Craft beer', description: 'The title of the saved search.' }),
  ),
  updated_at: t.Optional(
    t.String({
      example: '2015-08-16T02:17:02Z',
      description: 'When the saved search was last updated.',
    }),
  ),
})

export const TimeZoneSchema = t.Object({
  abbreviation: t.Optional(
    t.String({ example: 'NZDT', description: 'The abbreviation of the time zone.' }),
  ),
  formatted_name: t.Optional(
    t.String({
      example: '(GMT+13:00) Auckland',
      description: 'The formatted name of the time zone.',
    }),
  ),
  formatted_offset: t.Optional(
    t.String({ example: '+13:00', description: 'The formatted offset of the time zone.' }),
  ),
  identifier: t.Optional(
    t.String({
      example: 'Pacific/Auckland',
      description: 'The tz database name of the time zone.',
    }),
  ),
  name: t.Optional(t.String({ example: 'Auckland', description: 'The name of the time zone.' })),
  utc_offset: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 46800,
      description: "The time zone's UTC offset in seconds.",
    }),
  ),
})

export const TransactionSchema = t.Object({
  amount: t.Optional(t.Number({ example: 34.6 })),
  amount_in_base_currency: t.Optional(
    t.Number({
      example: 51.9,
      description: "The amount of the transaction in the user's base currency.",
    }),
  ),
  category: t.Optional(CategorySchema),
  cheque_number: t.Optional(t.String({ example: '503113643691' })),
  closing_balance: t.Optional(
    t.Number({
      example: 4312.32,
      description: 'The closing balance of the account at the transaction.',
    }),
  ),
  created_at: t.Optional(
    t.String({ example: '2018-02-27T22:42:22Z', description: 'When the transaction was created.' }),
  ),
  date: t.Optional(
    t.String({ example: '2018-02-27', description: 'The date the transaction took place.' }),
  ),
  id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 42,
      description: 'The unique identifier of the transaction.',
    }),
  ),
  is_transfer: t.Optional(
    t.Boolean({ example: false, description: 'Whether the transaction is a transfer.' }),
  ),
  labels: t.Optional(t.Array(t.String(), { example: ['foo', 'bar', 'baz'] })),
  memo: t.Optional(t.String({ example: 'An example memo' })),
  needs_review: t.Optional(
    t.Boolean({ example: true, description: 'Whether the transaction needs to be reviewed.' }),
  ),
  note: t.Optional(t.String({ example: 'I spent way too much on cheese here' })),
  original_payee: t.Optional(
    t.String({
      example: 'CARD4083ST MARTINS NEW WORLD CHRISTCHURCH',
      description: 'The payee the transaction was created with.',
    }),
  ),
  payee: t.Optional(
    t.String({
      example: 'St Martins New World',
      description: 'The payee/merchant of the transaction.',
    }),
  ),
  status: t.Optional(
    t.UnionEnum(['pending', 'posted'], {
      description:
        'The status of the transaction. Pending transactions are temporary and may be superseded later by their posted counterparts, which are permanent.',
      default: undefined,
    }),
  ),
  transaction_account: t.Optional(TransactionAccountSchema),
  type: t.Optional(
    t.UnionEnum(['debit', 'credit'], {
      example: 'credit',
      description: 'Whether the transaction is a debit or a credit',
      default: undefined,
    }),
  ),
  updated_at: t.Optional(
    t.String({
      example: '2018-02-27T22:42:22Z',
      description: 'When the transaction was last updated.',
    }),
  ),
  upload_source: t.Optional(
    t.String({ example: 'file', description: 'Where the transaction came from.' }),
  ),
})

export const UserSchema = t.Object({
  always_show_base_currency: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Whether the user wants to see all accounts in their base currency instead of the native account currency.',
    }),
  ),
  available_accounts: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 3,
      description: "The user's total number of available accounts.",
    }),
  ),
  available_budgets: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 3,
      description: "The user's total number of available budgets.",
    }),
  ),
  avatar_url: t.Optional(
    t.String({
      example: 'https://image.com/image.png',
      description: "The URL to the user's avatar.",
    }),
  ),
  base_currency_code: t.Optional(
    t.String({ example: 'NZD', description: "The user's base currency." }),
  ),
  beta_user: t.Optional(
    t.Boolean({ example: true, description: 'Whether the user has opted in to beta features.' }),
  ),
  created_at: t.Optional(
    t.String({ example: '2015-07-02T22:14:49Z', description: 'When the user signed up.' }),
  ),
  email: t.Optional(
    t.String({ example: 'user69@sample.com', description: "The user's email address." }),
  ),
  forecast_defer_recalculate: t.Optional(
    t.Boolean({
      example: false,
      description: "Whether the user's forecast recalculation should be deferred.",
    }),
  ),
  forecast_end_date: t.Optional(
    t.String({ example: '2015-07-15', description: "The date that the user's forecast ends." }),
  ),
  forecast_last_accessed_at: t.Optional(
    t.String({
      example: '2015-07-02T22:14:49Z',
      description: "When the user's forecast was last accessed.",
    }),
  ),
  forecast_last_updated_at: t.Optional(
    t.String({
      example: '2015-07-02T22:14:49Z',
      description: "When the user's forecast was last updated.",
    }),
  ),
  forecast_needs_recalculate: t.Optional(
    t.Boolean({
      example: true,
      description: "Whether the user's forecast needs to be recalculated.",
    }),
  ),
  forecast_start_date: t.Optional(
    t.String({ example: '2015-07-01', description: "The date that the user's forecast starts." }),
  ),
  id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 42,
      description: 'The unique identifier of the user.',
    }),
  ),
  is_reviewing_transactions: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Whether the user wants to review new transactions, transfer transactions or categorisation.',
    }),
  ),
  last_activity_at: t.Optional(
    t.String({
      example: '2015-07-02T22:14:49Z',
      description:
        'When the user last interacted with PocketSmith, via any application or the API.',
    }),
  ),
  last_logged_in_at: t.Optional(
    t.String({
      example: '2015-07-02T22:14:49Z',
      description: 'When the user last logged into PocketSmith.',
    }),
  ),
  login: t.Optional(t.String({ example: 'sampleuser69', description: "The user's username." })),
  name: t.Optional(
    t.String({
      example: 'Foo Barrington',
      description: 'The full name of the user, although not all users will have a name set.',
    }),
  ),
  time_zone: t.Optional(t.String({ example: 'Auckland', description: "The user's time zone." })),
  updated_at: t.Optional(
    t.String({ example: '2015-07-02T22:14:49Z', description: 'When the user was last updated.' }),
  ),
  using_multiple_currencies: t.Optional(
    t.Boolean({
      example: true,
      description: 'Whether the user has multiple currencies in use across their account.',
    }),
  ),
  week_start_day: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description:
        'The day of the week the user wishes their calendars to start on. A number between 0 and 6, where 0 is Sunday and 6 is Saturday.',
    }),
  ),
})
