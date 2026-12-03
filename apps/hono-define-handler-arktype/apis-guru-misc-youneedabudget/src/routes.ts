import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const LoanAccountPeriodicValueSchema = type({
  '[string]': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type LoanAccountPeriodicValue = typeof LoanAccountPeriodicValueSchema.infer

export const AccountTypeSchema = type(
  "'checking' | 'savings' | 'cash' | 'creditCard' | 'lineOfCredit' | 'otherAsset' | 'otherLiability' | 'mortgage' | 'autoLoan' | 'studentLoan' | 'personalLoan' | 'medicalDebt' | 'otherDebt'",
).describe('The type of account')

export type AccountType = typeof AccountTypeSchema.infer

export const AccountSchema = type({
  balance: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The current balance of the account in milliunits format'),
  cleared_balance: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The current cleared balance of the account in milliunits format'),
  closed: type('boolean').describe('Whether this account is closed or not'),
  'debt_escrow_amounts?': LoanAccountPeriodicValueSchema,
  'debt_interest_rates?': LoanAccountPeriodicValueSchema,
  'debt_minimum_payments?': LoanAccountPeriodicValueSchema,
  'debt_original_balance?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The original debt/loan account balance, specified in milliunits format.'),
  deleted: type('boolean').describe(
    'Whether or not the account has been deleted.  Deleted accounts will only be included in delta requests.',
  ),
  'direct_import_in_error?': type('boolean').describe(
    'If an account linked to a financial institution (direct_import_linked=true) and the linked connection is not in a healthy state, this will be true.',
  ),
  'direct_import_linked?': type('boolean').describe(
    'Whether or not the account is linked to a financial institution for automatic transaction import.',
  ),
  id: 'string.uuid',
  'last_reconciled_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('A date/time specifying when the account was last reconciled.'),
  name: 'string',
  'note?': 'string',
  on_budget: type('boolean').describe('Whether this account is on budget or not'),
  transfer_payee_id: type('string.uuid').describe(
    'The payee id which should be used when transferring to this account',
  ),
  type: AccountTypeSchema,
  uncleared_balance: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The current uncleared balance of the account in milliunits format'),
})

export type Account = typeof AccountSchema.infer

export const AccountResponseSchema = type({ data: type({ account: AccountSchema }) })

export type AccountResponse = typeof AccountResponseSchema.infer

export const AccountsResponseSchema = type({
  data: type({
    accounts: type(AccountSchema).array(),
    server_knowledge: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The knowledge of the server'),
  }),
})

export type AccountsResponse = typeof AccountsResponseSchema.infer

export const CurrencyFormatSchema = type({
  currency_symbol: 'string',
  decimal_digits: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  decimal_separator: 'string',
  display_symbol: 'boolean',
  example_format: 'string',
  group_separator: 'string',
  iso_code: 'string',
  symbol_first: 'boolean',
}).describe(
  'The currency format setting for the budget.  In some cases the format will not be available and will be specified as null.',
)

export type CurrencyFormat = typeof CurrencyFormatSchema.infer

export const DateFormatSchema = type({ format: 'string' }).describe(
  'The date format setting for the budget.  In some cases the format will not be available and will be specified as null.',
)

export type DateFormat = typeof DateFormatSchema.infer

export const BudgetSummarySchema = type({
  'accounts?': type(AccountSchema)
    .array()
    .describe(
      'The budget accounts (only included if `include_accounts=true` specified as query parameter)',
    ),
  'currency_format?': CurrencyFormatSchema,
  'date_format?': DateFormatSchema,
  'first_month?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The earliest budget month'),
  id: 'string.uuid',
  'last_modified_on?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The last time any changes were made to the budget from either a web or mobile client',
  ),
  'last_month?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The latest budget month'),
  name: 'string',
})

export type BudgetSummary = typeof BudgetSummarySchema.infer

export const CategorySchema = type({
  activity: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Activity amount in milliunits format'),
  balance: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Balance in milliunits format'),
  budgeted: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Budgeted amount in milliunits format'),
  category_group_id: 'string.uuid',
  deleted: type('boolean').describe(
    'Whether or not the category has been deleted.  Deleted categories will only be included in delta requests.',
  ),
  'goal_cadence?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The goal cadence',
  ),
  'goal_cadence_frequency?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The goal cadence frequency'),
  'goal_creation_month?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The month a goal was created'),
  'goal_day?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The day of the goal',
  ),
  'goal_months_to_budget?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The number of months, including the current month, left in the current goal period.'),
  'goal_overall_funded?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The total amount funded towards the goal within the current goal period.'),
  'goal_overall_left?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The amount of funding still needed to complete the goal within the current goal period.',
    ),
  'goal_percentage_complete?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The percentage completion of the goal'),
  'goal_target?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The goal target amount in milliunits'),
  'goal_target_month?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The original target month for the goal to be completed.  Only some goal types specify this date.',
  ),
  'goal_type?': type("'TB' | 'TBD' | 'MF' | 'NEED' | 'DEBT' | null").describe(
    "The type of goal, if the category has a goal (TB='Target Category Balance', TBD='Target Category Balance by Date', MF='Monthly Funding', NEED='Plan Your Spending')",
  ),
  'goal_under_funded?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "The amount of funding still needed in the current month to stay on track towards completing the goal within the current goal period.  This amount will generally correspond to the 'Underfunded' amount in the web and mobile clients except when viewing a category with a Needed for Spending Goal in a future month.  The web and mobile clients will ignore any funding from a prior goal period when viewing category with a Needed for Spending Goal in a future month.",
    ),
  hidden: type('boolean').describe('Whether or not the category is hidden'),
  id: 'string.uuid',
  name: 'string',
  'note?': 'string',
  'original_category_group_id?': type('string.uuid').describe(
    'If category is hidden this is the id of the category group it originally belonged to before it was hidden.',
  ),
})

export type Category = typeof CategorySchema.infer

export const CategoryGroupSchema = type({
  deleted: type('boolean').describe(
    'Whether or not the category group has been deleted.  Deleted category groups will only be included in delta requests.',
  ),
  hidden: type('boolean').describe('Whether or not the category group is hidden'),
  id: 'string.uuid',
  name: 'string',
})

export type CategoryGroup = typeof CategoryGroupSchema.infer

export const MonthSummarySchema = type({
  activity: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "The total amount of transactions in the month, excluding those categorized to 'Inflow: Ready to Assign'",
    ),
  'age_of_money?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The Age of Money as of the month',
  ),
  budgeted: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The total amount budgeted in the month'),
  deleted: type('boolean').describe(
    'Whether or not the month has been deleted.  Deleted months will only be included in delta requests.',
  ),
  income: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "The total amount of transactions categorized to 'Inflow: Ready to Assign' in the month",
    ),
  month: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'note?': 'string',
  to_be_budgeted: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe("The available amount for 'Ready to Assign'"),
})

export type MonthSummary = typeof MonthSummarySchema.infer

export const MonthDetailSchema = type(MonthSummarySchema).and(
  type({
    categories: type(CategorySchema)
      .array()
      .describe(
        'The budget month categories.  Amounts (budgeted, activity, balance, etc.) are specific to the {month} parameter specified.',
      ),
  }),
)

export type MonthDetail = typeof MonthDetailSchema.infer

export const PayeeLocationSchema = type({
  deleted: type('boolean').describe(
    'Whether or not the payee location has been deleted.  Deleted payee locations will only be included in delta requests.',
  ),
  id: 'string.uuid',
  latitude: 'string',
  longitude: 'string',
  payee_id: 'string.uuid',
})

export type PayeeLocation = typeof PayeeLocationSchema.infer

export const PayeeSchema = type({
  deleted: type('boolean').describe(
    'Whether or not the payee has been deleted.  Deleted payees will only be included in delta requests.',
  ),
  id: 'string.uuid',
  name: 'string',
  'transfer_account_id?': type('string').describe(
    'If a transfer payee, the `account_id` to which this payee transfers to',
  ),
})

export type Payee = typeof PayeeSchema.infer

export const ScheduledSubTransactionSchema = type({
  amount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The scheduled subtransaction amount in milliunits format'),
  'category_id?': 'string.uuid',
  deleted: type('boolean').describe(
    'Whether or not the scheduled subtransaction has been deleted.  Deleted scheduled subtransactions will only be included in delta requests.',
  ),
  id: 'string.uuid',
  'memo?': 'string',
  'payee_id?': 'string.uuid',
  scheduled_transaction_id: 'string.uuid',
  'transfer_account_id?': type('string.uuid').describe(
    'If a transfer, the account_id which the scheduled subtransaction transfers to',
  ),
})

export type ScheduledSubTransaction = typeof ScheduledSubTransactionSchema.infer

export const ScheduledTransactionSummarySchema = type({
  account_id: 'string.uuid',
  amount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The scheduled transaction amount in milliunits format'),
  'category_id?': 'string.uuid',
  date_first: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The first date for which the Scheduled Transaction was scheduled.'),
  date_next: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The next date for which the Scheduled Transaction is scheduled.'),
  deleted: type('boolean').describe(
    'Whether or not the scheduled transaction has been deleted.  Deleted scheduled transactions will only be included in delta requests.',
  ),
  'flag_color?': type("'red' | 'orange' | 'yellow' | 'green' | 'blue' | 'purple' | null").describe(
    'The scheduled transaction flag',
  ),
  frequency:
    "'never' | 'daily' | 'weekly' | 'everyOtherWeek' | 'twiceAMonth' | 'every4Weeks' | 'monthly' | 'everyOtherMonth' | 'every3Months' | 'every4Months' | 'twiceAYear' | 'yearly' | 'everyOtherYear'",
  id: 'string.uuid',
  'memo?': 'string',
  'payee_id?': 'string.uuid',
  'transfer_account_id?': type('string.uuid').describe(
    'If a transfer, the account_id which the scheduled transaction transfers to',
  ),
})

export type ScheduledTransactionSummary = typeof ScheduledTransactionSummarySchema.infer

export const SubTransactionSchema = type({
  amount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The subtransaction amount in milliunits format'),
  'category_id?': 'string.uuid',
  'category_name?': 'string',
  deleted: type('boolean').describe(
    'Whether or not the subtransaction has been deleted.  Deleted subtransactions will only be included in delta requests.',
  ),
  id: 'string',
  'memo?': 'string',
  'payee_id?': 'string.uuid',
  'payee_name?': 'string',
  transaction_id: 'string',
  'transfer_account_id?': type('string.uuid').describe(
    'If a transfer, the account_id which the subtransaction transfers to',
  ),
  'transfer_transaction_id?': type('string').describe(
    'If a transfer, the id of transaction on the other side of the transfer',
  ),
})

export type SubTransaction = typeof SubTransactionSchema.infer

export const TransactionSummarySchema = type({
  account_id: 'string.uuid',
  amount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The transaction amount in milliunits format'),
  approved: type('boolean').describe('Whether or not the transaction is approved'),
  'category_id?': 'string.uuid',
  cleared: type("'cleared' | 'uncleared' | 'reconciled'").describe(
    'The cleared status of the transaction',
  ),
  date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The transaction date in ISO format (e.g. 2016-12-01)'),
  'debt_transaction_type?': type(
    "'payment' | 'refund' | 'fee' | 'interest' | 'escrow' | 'balancedAdjustment' | 'credit' | 'charge' | null",
  ).describe('If the transaction is a debt/loan account transaction, the type of transaction'),
  deleted: type('boolean').describe(
    'Whether or not the transaction has been deleted.  Deleted transactions will only be included in delta requests.',
  ),
  'flag_color?': type("'red' | 'orange' | 'yellow' | 'green' | 'blue' | 'purple' | null").describe(
    'The transaction flag',
  ),
  id: 'string',
  'import_id?': type('string').describe(
    "If the transaction was imported, this field is a unique (by account) import identifier.  If this transaction was imported through File Based Import or Direct Import and not through the API, the import_id will have the format: 'YNAB:[milliunit_amount]:[iso_date]:[occurrence]'.  For example, a transaction dated 2015-12-30 in the amount of -$294.23 USD would have an import_id of 'YNAB:-294230:2015-12-30:1'.  If a second transaction on the same account was imported and had the same date and same amount, its import_id would be 'YNAB:-294230:2015-12-30:2'.",
  ),
  'import_payee_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe(
      'If the transaction was imported, the payee name that was used when importing and before applying any payee rename rules',
    ),
  'import_payee_name_original?': type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe(
      'If the transaction was imported, the original payee name as it appeared on the statement',
    ),
  'matched_transaction_id?': type('string').describe(
    'If transaction is matched, the id of the matched transaction',
  ),
  'memo?': 'string',
  'payee_id?': 'string.uuid',
  'transfer_account_id?': type('string.uuid').describe(
    'If a transfer transaction, the account to which it transfers',
  ),
  'transfer_transaction_id?': type('string').describe(
    'If a transfer transaction, the id of transaction on the other side of the transfer',
  ),
})

export type TransactionSummary = typeof TransactionSummarySchema.infer

export const BudgetDetailSchema = type(BudgetSummarySchema).and(
  type({
    'accounts?': type(AccountSchema).array(),
    'categories?': type(CategorySchema).array(),
    'category_groups?': type(CategoryGroupSchema).array(),
    'months?': type(MonthDetailSchema).array(),
    'payee_locations?': type(PayeeLocationSchema).array(),
    'payees?': type(PayeeSchema).array(),
    'scheduled_subtransactions?': type(ScheduledSubTransactionSchema).array(),
    'scheduled_transactions?': type(ScheduledTransactionSummarySchema).array(),
    'subtransactions?': type(SubTransactionSchema).array(),
    'transactions?': type(TransactionSummarySchema).array(),
  }),
)

export type BudgetDetail = typeof BudgetDetailSchema.infer

export const BudgetDetailResponseSchema = type({
  data: type({
    budget: BudgetDetailSchema,
    server_knowledge: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The knowledge of the server'),
  }),
})

export type BudgetDetailResponse = typeof BudgetDetailResponseSchema.infer

export const BudgetSettingsSchema = type({
  currency_format: CurrencyFormatSchema,
  date_format: DateFormatSchema,
})

export type BudgetSettings = typeof BudgetSettingsSchema.infer

export const BudgetSettingsResponseSchema = type({ data: type({ settings: BudgetSettingsSchema }) })

export type BudgetSettingsResponse = typeof BudgetSettingsResponseSchema.infer

export const BudgetSummaryResponseSchema = type({
  data: type({
    budgets: type(BudgetSummarySchema).array(),
    'default_budget?': BudgetSummarySchema,
  }),
})

export type BudgetSummaryResponse = typeof BudgetSummaryResponseSchema.infer

export const BulkResponseSchema = type({
  data: type({
    bulk: type({
      duplicate_import_ids: type('string[]').describe(
        'If any Transactions were not created because they had an `import_id` matching a transaction already on the same account, the specified import_id(s) will be included in this list.',
      ),
      transaction_ids: type('string[]').describe('The list of Transaction ids that were created.'),
    }),
  }),
})

export type BulkResponse = typeof BulkResponseSchema.infer

export const SaveSubTransactionSchema = type({
  amount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The subtransaction amount in milliunits format.'),
  'category_id?': type('string.uuid').describe(
    'The category for the subtransaction.  Credit Card Payment categories are not permitted and will be ignored if supplied.',
  ),
  'memo?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'payee_id?': type('string.uuid').describe('The payee for the subtransaction.'),
  'payee_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe(
      'The payee name.  If a `payee_name` value is provided and `payee_id` has a null value, the `payee_name` value will be used to resolve the payee by either (1) a matching payee rename rule (only if import_id is also specified on parent transaction) or (2) a payee with the same name or (3) creation of a new payee.',
    ),
})

export type SaveSubTransaction = typeof SaveSubTransactionSchema.infer

export const SaveTransactionWithOptionalFieldsSchema = type({
  'account_id?': 'string.uuid',
  'amount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The transaction amount in milliunits format.  Split transaction amounts cannot be changed and if a different amount is supplied it will be ignored.',
    ),
  'approved?': type('boolean').describe(
    'Whether or not the transaction is approved.  If not supplied, transaction will be unapproved by default.',
  ),
  'category_id?': type('string.uuid').describe(
    'The category for the transaction.  To configure a split transaction, you can specify null for `category_id` and provide a `subtransactions` array as part of the transaction object.  If an existing transaction is a split, the `category_id` cannot be changed.  Credit Card Payment categories are not permitted and will be ignored if supplied.',
  ),
  'cleared?': type("'cleared' | 'uncleared' | 'reconciled'").describe(
    'The cleared status of the transaction',
  ),
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The transaction date in ISO format (e.g. 2016-12-01).  Future dates (scheduled transactions) are not permitted.  Split transaction dates cannot be changed and if a different date is supplied it will be ignored.',
  ),
  'flag_color?': type("'red' | 'orange' | 'yellow' | 'green' | 'blue' | 'purple' | null").describe(
    'The transaction flag',
  ),
  'import_id?': type('string')
    .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
    .describe(
      'If specified, the new transaction will be assigned this `import_id` and considered "imported".  We will also attempt to match this imported transaction to an existing "user-entered" transation on the same account, with the same amount, and with a date +/-10 days from the imported transaction date.<br><br>Transactions imported through File Based Import or Direct Import (not through the API) are assigned an import_id in the format: \'YNAB:[milliunit_amount]:[iso_date]:[occurrence]\'. For example, a transaction dated 2015-12-30 in the amount of -$294.23 USD would have an import_id of \'YNAB:-294230:2015-12-30:1\'.  If a second transaction on the same account was imported and had the same date and same amount, its import_id would be \'YNAB:-294230:2015-12-30:2\'.  Using a consistent format will prevent duplicates through Direct Import and File Based Import.<br><br>If import_id is omitted or specified as null, the transaction will be treated as a "user-entered" transaction. As such, it will be eligible to be matched against transactions later being imported (via DI, FBI, or API).',
    ),
  'memo?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'payee_id?': type('string.uuid').describe(
    'The payee for the transaction.  To create a transfer between two accounts, use the account transfer payee pointing to the target account.  Account transfer payees are specified as `tranfer_payee_id` on the account resource.',
  ),
  'payee_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe(
      'The payee name.  If a `payee_name` value is provided and `payee_id` has a null value, the `payee_name` value will be used to resolve the payee by either (1) a matching payee rename rule (only if `import_id` is also specified) or (2) a payee with the same name or (3) creation of a new payee.',
    ),
  'subtransactions?': type(SaveSubTransactionSchema)
    .array()
    .describe(
      'An array of subtransactions to configure a transaction as a split.  Updating `subtransactions` on an existing split transaction is not supported.',
    ),
})

export type SaveTransactionWithOptionalFields = typeof SaveTransactionWithOptionalFieldsSchema.infer

export const SaveTransactionSchema = type('unknown').and(SaveTransactionWithOptionalFieldsSchema)

export type SaveTransaction = typeof SaveTransactionSchema.infer

export const BulkTransactionsSchema = type({ transactions: type(SaveTransactionSchema).array() })

export type BulkTransactions = typeof BulkTransactionsSchema.infer

export const CategoryGroupWithCategoriesSchema = type(CategoryGroupSchema).and(
  type({
    categories: type(CategorySchema)
      .array()
      .describe(
        'Category group categories.  Amounts (budgeted, activity, balance, etc.) are specific to the current budget month (UTC).',
      ),
  }),
)

export type CategoryGroupWithCategories = typeof CategoryGroupWithCategoriesSchema.infer

export const CategoriesResponseSchema = type({
  data: type({
    category_groups: type(CategoryGroupWithCategoriesSchema).array(),
    server_knowledge: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The knowledge of the server'),
  }),
})

export type CategoriesResponse = typeof CategoriesResponseSchema.infer

export const CategoryResponseSchema = type({ data: type({ category: CategorySchema }) })

export type CategoryResponse = typeof CategoryResponseSchema.infer

export const ErrorDetailSchema = type({ detail: 'string', id: 'string', name: 'string' })

export type ErrorDetail = typeof ErrorDetailSchema.infer

export const ErrorResponseSchema = type({ error: ErrorDetailSchema })

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const HybridTransactionSchema = type(TransactionSummarySchema).and(
  type({
    account_name: 'string',
    'category_name?': 'string',
    'parent_transaction_id?': type('string').describe(
      'For subtransaction types, this is the id of the parent transaction.  For transaction types, this id will be always be null.',
    ),
    'payee_name?': 'string',
    type: type("'transaction' | 'subtransaction'").describe(
      'Whether the hybrid transaction represents a regular transaction or a subtransaction',
    ),
  }),
)

export type HybridTransaction = typeof HybridTransactionSchema.infer

export const HybridTransactionsResponseSchema = type({
  data: type({
    'server_knowledge?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The knowledge of the server'),
    transactions: type(HybridTransactionSchema).array(),
  }),
})

export type HybridTransactionsResponse = typeof HybridTransactionsResponseSchema.infer

export const MonthDetailResponseSchema = type({ data: type({ month: MonthDetailSchema }) })

export type MonthDetailResponse = typeof MonthDetailResponseSchema.infer

export const MonthSummariesResponseSchema = type({
  data: type({
    months: type(MonthSummarySchema).array(),
    server_knowledge: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The knowledge of the server'),
  }),
})

export type MonthSummariesResponse = typeof MonthSummariesResponseSchema.infer

export const SaveMonthCategorySchema = type({
  budgeted: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Budgeted amount in milliunits format'),
})

export type SaveMonthCategory = typeof SaveMonthCategorySchema.infer

export const PatchMonthCategoryWrapperSchema = type({ category: SaveMonthCategorySchema })

export type PatchMonthCategoryWrapper = typeof PatchMonthCategoryWrapperSchema.infer

export const SaveTransactionWithIdSchema = type(type({ 'id?': 'string' })).and(
  SaveTransactionWithOptionalFieldsSchema,
)

export type SaveTransactionWithId = typeof SaveTransactionWithIdSchema.infer

export const PatchTransactionsWrapperSchema = type({
  transactions: type(SaveTransactionWithIdSchema).array(),
})

export type PatchTransactionsWrapper = typeof PatchTransactionsWrapperSchema.infer

export const PayeeLocationResponseSchema = type({
  data: type({ payee_location: PayeeLocationSchema }),
})

export type PayeeLocationResponse = typeof PayeeLocationResponseSchema.infer

export const PayeeLocationsResponseSchema = type({
  data: type({ payee_locations: type(PayeeLocationSchema).array() }),
})

export type PayeeLocationsResponse = typeof PayeeLocationsResponseSchema.infer

export const PayeeResponseSchema = type({ data: type({ payee: PayeeSchema }) })

export type PayeeResponse = typeof PayeeResponseSchema.infer

export const PayeesResponseSchema = type({
  data: type({
    payees: type(PayeeSchema).array(),
    server_knowledge: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The knowledge of the server'),
  }),
})

export type PayeesResponse = typeof PayeesResponseSchema.infer

export const SaveAccountSchema = type({
  balance: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The current balance of the account in milliunits format'),
  name: type('string').describe('The name of the account'),
  type: AccountTypeSchema,
})

export type SaveAccount = typeof SaveAccountSchema.infer

export const PostAccountWrapperSchema = type({ account: SaveAccountSchema })

export type PostAccountWrapper = typeof PostAccountWrapperSchema.infer

export const PostTransactionsWrapperSchema = type({
  'transaction?': SaveTransactionSchema,
  'transactions?': type(SaveTransactionSchema).array(),
})

export type PostTransactionsWrapper = typeof PostTransactionsWrapperSchema.infer

export const PutTransactionWrapperSchema = type({ transaction: SaveTransactionSchema })

export type PutTransactionWrapper = typeof PutTransactionWrapperSchema.infer

export const SaveCategoryResponseSchema = type({
  data: type({
    category: CategorySchema,
    server_knowledge: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The knowledge of the server'),
  }),
})

export type SaveCategoryResponse = typeof SaveCategoryResponseSchema.infer

export const TransactionDetailSchema = type(TransactionSummarySchema).and(
  type({
    account_name: 'string',
    'category_name?': 'string',
    'payee_name?': 'string',
    subtransactions: type(SubTransactionSchema)
      .array()
      .describe('If a split transaction, the subtransactions.'),
  }),
)

export type TransactionDetail = typeof TransactionDetailSchema.infer

export const SaveTransactionsResponseSchema = type({
  data: type({
    'duplicate_import_ids?': type('string[]').describe(
      'If multiple transactions were specified, a list of import_ids that were not created because of an existing `import_id` found on the same account',
    ),
    server_knowledge: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The knowledge of the server'),
    'transaction?': TransactionDetailSchema,
    transaction_ids: type('string[]').describe('The transaction ids that were saved'),
    'transactions?': type(TransactionDetailSchema)
      .array()
      .describe('If multiple transactions were specified, the transactions that were saved'),
  }),
})

export type SaveTransactionsResponse = typeof SaveTransactionsResponseSchema.infer

export const ScheduledTransactionDetailSchema = type(ScheduledTransactionSummarySchema).and(
  type({
    account_name: 'string',
    'category_name?': 'string',
    'payee_name?': 'string',
    subtransactions: type(ScheduledSubTransactionSchema)
      .array()
      .describe('If a split scheduled transaction, the subtransactions.'),
  }),
)

export type ScheduledTransactionDetail = typeof ScheduledTransactionDetailSchema.infer

export const ScheduledTransactionResponseSchema = type({
  data: type({ scheduled_transaction: ScheduledTransactionDetailSchema }),
})

export type ScheduledTransactionResponse = typeof ScheduledTransactionResponseSchema.infer

export const ScheduledTransactionsResponseSchema = type({
  data: type({
    scheduled_transactions: type(ScheduledTransactionDetailSchema).array(),
    server_knowledge: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The knowledge of the server'),
  }),
})

export type ScheduledTransactionsResponse = typeof ScheduledTransactionsResponseSchema.infer

export const TransactionResponseSchema = type({
  data: type({ transaction: TransactionDetailSchema }),
})

export type TransactionResponse = typeof TransactionResponseSchema.infer

export const TransactionsImportResponseSchema = type({
  data: type({
    transaction_ids: type('string[]').describe('The list of transaction ids that were imported.'),
  }),
})

export type TransactionsImportResponse = typeof TransactionsImportResponseSchema.infer

export const TransactionsResponseSchema = type({
  data: type({
    server_knowledge: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The knowledge of the server'),
    transactions: type(TransactionDetailSchema).array(),
  }),
})

export type TransactionsResponse = typeof TransactionsResponseSchema.infer

export const UserSchema = type({ id: 'string.uuid' })

export type User = typeof UserSchema.infer

export const UserResponseSchema = type({ data: type({ user: UserSchema }) })

export type UserResponse = typeof UserResponseSchema.infer

export const BearerSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }

export const getBudgetsHandler = defineHandler({
  query: {
    '~standard': type({
      'include_accounts?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': BudgetSummaryResponseSchema['~standard'] },
})

export const getBudgetsBudgetIdHandler = defineHandler({
  param: { '~standard': type({ budget_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'last_knowledge_of_server?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': BudgetDetailResponseSchema['~standard'] },
})

export const getBudgetsBudgetIdAccountsHandler = defineHandler({
  param: { '~standard': type({ budget_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'last_knowledge_of_server?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': AccountsResponseSchema['~standard'] },
})

export const postBudgetsBudgetIdAccountsHandler = defineHandler({
  param: { '~standard': type({ budget_id: 'string' })['~standard'] },
  json: { '~standard': PostAccountWrapperSchema['~standard'] },
  response: { '~standard': AccountResponseSchema['~standard'] },
})

export const getBudgetsBudgetIdAccountsAccountIdHandler = defineHandler({
  param: { '~standard': type({ budget_id: 'string', account_id: 'string.uuid' })['~standard'] },
  response: { '~standard': AccountResponseSchema['~standard'] },
})

export const getBudgetsBudgetIdAccountsAccountIdTransactionsHandler = defineHandler({
  param: { '~standard': type({ budget_id: 'string', account_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'since_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'type?': "'uncategorized' | 'unapproved'",
      'last_knowledge_of_server?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': TransactionsResponseSchema['~standard'] },
})

export const getBudgetsBudgetIdCategoriesHandler = defineHandler({
  param: { '~standard': type({ budget_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'last_knowledge_of_server?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': CategoriesResponseSchema['~standard'] },
})

export const getBudgetsBudgetIdCategoriesCategoryIdHandler = defineHandler({
  param: { '~standard': type({ budget_id: 'string', category_id: 'string' })['~standard'] },
  response: { '~standard': CategoryResponseSchema['~standard'] },
})

export const getBudgetsBudgetIdCategoriesCategoryIdTransactionsHandler = defineHandler({
  param: { '~standard': type({ budget_id: 'string', category_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'since_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'type?': "'uncategorized' | 'unapproved'",
      'last_knowledge_of_server?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': HybridTransactionsResponseSchema['~standard'] },
})

export const getBudgetsBudgetIdMonthsHandler = defineHandler({
  param: { '~standard': type({ budget_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'last_knowledge_of_server?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': MonthSummariesResponseSchema['~standard'] },
})

export const getBudgetsBudgetIdMonthsMonthHandler = defineHandler({
  param: {
    '~standard': type({
      budget_id: 'string',
      month: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': MonthDetailResponseSchema['~standard'] },
})

export const getBudgetsBudgetIdMonthsMonthCategoriesCategoryIdHandler = defineHandler({
  param: {
    '~standard': type({
      budget_id: 'string',
      month: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      category_id: 'string',
    })['~standard'],
  },
  response: { '~standard': CategoryResponseSchema['~standard'] },
})

export const patchBudgetsBudgetIdMonthsMonthCategoriesCategoryIdHandler = defineHandler({
  param: {
    '~standard': type({
      budget_id: 'string',
      month: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      category_id: 'string',
    })['~standard'],
  },
  json: { '~standard': PatchMonthCategoryWrapperSchema['~standard'] },
  response: { '~standard': SaveCategoryResponseSchema['~standard'] },
})

export const getBudgetsBudgetIdPayeeLocationsHandler = defineHandler({
  param: { '~standard': type({ budget_id: 'string' })['~standard'] },
  response: { '~standard': PayeeLocationsResponseSchema['~standard'] },
})

export const getBudgetsBudgetIdPayeeLocationsPayeeLocationIdHandler = defineHandler({
  param: { '~standard': type({ budget_id: 'string', payee_location_id: 'string' })['~standard'] },
  response: { '~standard': PayeeLocationResponseSchema['~standard'] },
})

export const getBudgetsBudgetIdPayeesHandler = defineHandler({
  param: { '~standard': type({ budget_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'last_knowledge_of_server?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': PayeesResponseSchema['~standard'] },
})

export const getBudgetsBudgetIdPayeesPayeeIdHandler = defineHandler({
  param: { '~standard': type({ budget_id: 'string', payee_id: 'string' })['~standard'] },
  response: { '~standard': PayeeResponseSchema['~standard'] },
})

export const getBudgetsBudgetIdPayeesPayeeIdPayeeLocationsHandler = defineHandler({
  param: { '~standard': type({ budget_id: 'string', payee_id: 'string' })['~standard'] },
  response: { '~standard': PayeeLocationsResponseSchema['~standard'] },
})

export const getBudgetsBudgetIdPayeesPayeeIdTransactionsHandler = defineHandler({
  param: { '~standard': type({ budget_id: 'string', payee_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'since_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'type?': "'uncategorized' | 'unapproved'",
      'last_knowledge_of_server?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': HybridTransactionsResponseSchema['~standard'] },
})

export const getBudgetsBudgetIdScheduledTransactionsHandler = defineHandler({
  param: { '~standard': type({ budget_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'last_knowledge_of_server?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ScheduledTransactionsResponseSchema['~standard'] },
})

export const getBudgetsBudgetIdScheduledTransactionsScheduledTransactionIdHandler = defineHandler({
  param: {
    '~standard': type({ budget_id: 'string', scheduled_transaction_id: 'string' })['~standard'],
  },
  response: { '~standard': ScheduledTransactionResponseSchema['~standard'] },
})

export const getBudgetsBudgetIdSettingsHandler = defineHandler({
  param: { '~standard': type({ budget_id: 'string' })['~standard'] },
  response: { '~standard': BudgetSettingsResponseSchema['~standard'] },
})

export const getBudgetsBudgetIdTransactionsHandler = defineHandler({
  param: { '~standard': type({ budget_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'since_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'type?': "'uncategorized' | 'unapproved'",
      'last_knowledge_of_server?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': TransactionsResponseSchema['~standard'] },
})

export const postBudgetsBudgetIdTransactionsHandler = defineHandler({
  param: { '~standard': type({ budget_id: 'string' })['~standard'] },
  json: { '~standard': PostTransactionsWrapperSchema['~standard'] },
  response: { '~standard': SaveTransactionsResponseSchema['~standard'] },
})

export const patchBudgetsBudgetIdTransactionsHandler = defineHandler({
  param: { '~standard': type({ budget_id: 'string' })['~standard'] },
  json: { '~standard': PatchTransactionsWrapperSchema['~standard'] },
  response: { '~standard': SaveTransactionsResponseSchema['~standard'] },
})

export const postBudgetsBudgetIdTransactionsBulkHandler = defineHandler({
  param: { '~standard': type({ budget_id: 'string' })['~standard'] },
  json: { '~standard': BulkTransactionsSchema['~standard'] },
  response: { '~standard': BulkResponseSchema['~standard'] },
})

export const postBudgetsBudgetIdTransactionsImportHandler = defineHandler({
  param: { '~standard': type({ budget_id: 'string' })['~standard'] },
  response: { '~standard': TransactionsImportResponseSchema['~standard'] },
})

export const getBudgetsBudgetIdTransactionsTransactionIdHandler = defineHandler({
  param: { '~standard': type({ budget_id: 'string', transaction_id: 'string' })['~standard'] },
  response: { '~standard': TransactionResponseSchema['~standard'] },
})

export const putBudgetsBudgetIdTransactionsTransactionIdHandler = defineHandler({
  param: { '~standard': type({ budget_id: 'string', transaction_id: 'string' })['~standard'] },
  json: { '~standard': PutTransactionWrapperSchema['~standard'] },
  response: { '~standard': TransactionResponseSchema['~standard'] },
})

export const deleteBudgetsBudgetIdTransactionsTransactionIdHandler = defineHandler({
  param: { '~standard': type({ budget_id: 'string', transaction_id: 'string' })['~standard'] },
  response: { '~standard': TransactionResponseSchema['~standard'] },
})

export const getUserHandler = defineHandler({
  response: { '~standard': UserResponseSchema['~standard'] },
})
