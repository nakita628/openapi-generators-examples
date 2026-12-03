import { t } from 'elysia'

export const LoanAccountPeriodicValueSchema = t.Record(
  t.String(),
  t.Integer({ format: 'int64', maximum: 9007199254740991 }),
)

export const AccountTypeSchema = t.UnionEnum(
  [
    'checking',
    'savings',
    'cash',
    'creditCard',
    'lineOfCredit',
    'otherAsset',
    'otherLiability',
    'mortgage',
    'autoLoan',
    'studentLoan',
    'personalLoan',
    'medicalDebt',
    'otherDebt',
  ],
  { description: 'The type of account', default: undefined },
)

export const AccountSchema = t.Object({
  balance: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The current balance of the account in milliunits format',
  }),
  cleared_balance: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The current cleared balance of the account in milliunits format',
  }),
  closed: t.Boolean({ description: 'Whether this account is closed or not' }),
  debt_escrow_amounts: t.Optional(LoanAccountPeriodicValueSchema),
  debt_interest_rates: t.Optional(LoanAccountPeriodicValueSchema),
  debt_minimum_payments: t.Optional(LoanAccountPeriodicValueSchema),
  debt_original_balance: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The original debt/loan account balance, specified in milliunits format.',
    }),
  ),
  deleted: t.Boolean({
    description:
      'Whether or not the account has been deleted.  Deleted accounts will only be included in delta requests.',
  }),
  direct_import_in_error: t.Optional(
    t.Boolean({
      description:
        'If an account linked to a financial institution (direct_import_linked=true) and the linked connection is not in a healthy state, this will be true.',
    }),
  ),
  direct_import_linked: t.Optional(
    t.Boolean({
      description:
        'Whether or not the account is linked to a financial institution for automatic transaction import.',
    }),
  ),
  id: t.String({ format: 'uuid' }),
  last_reconciled_at: t.Optional(
    t.Date({ description: 'A date/time specifying when the account was last reconciled.' }),
  ),
  name: t.String(),
  note: t.Optional(t.String()),
  on_budget: t.Boolean({ description: 'Whether this account is on budget or not' }),
  transfer_payee_id: t.String({
    format: 'uuid',
    description: 'The payee id which should be used when transferring to this account',
  }),
  type: AccountTypeSchema,
  uncleared_balance: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The current uncleared balance of the account in milliunits format',
  }),
})

export const AccountResponseSchema = t.Object({ data: t.Object({ account: AccountSchema }) })

export const AccountsResponseSchema = t.Object({
  data: t.Object({
    accounts: t.Array(AccountSchema),
    server_knowledge: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The knowledge of the server',
    }),
  }),
})

export const CurrencyFormatSchema = t.Object(
  {
    currency_symbol: t.String(),
    decimal_digits: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    decimal_separator: t.String(),
    display_symbol: t.Boolean(),
    example_format: t.String(),
    group_separator: t.String(),
    iso_code: t.String(),
    symbol_first: t.Boolean(),
  },
  {
    description:
      'The currency format setting for the budget.  In some cases the format will not be available and will be specified as null.',
  },
)

export const DateFormatSchema = t.Object(
  { format: t.String() },
  {
    description:
      'The date format setting for the budget.  In some cases the format will not be available and will be specified as null.',
  },
)

export const BudgetSummarySchema = t.Object({
  accounts: t.Optional(
    t.Array(AccountSchema, {
      description:
        'The budget accounts (only included if `include_accounts=true` specified as query parameter)',
    }),
  ),
  currency_format: t.Optional(CurrencyFormatSchema),
  date_format: t.Optional(DateFormatSchema),
  first_month: t.Optional(t.Date({ description: 'The earliest budget month' })),
  id: t.String({ format: 'uuid' }),
  last_modified_on: t.Optional(
    t.Date({
      description:
        'The last time any changes were made to the budget from either a web or mobile client',
    }),
  ),
  last_month: t.Optional(t.Date({ description: 'The latest budget month' })),
  name: t.String(),
})

export const CategorySchema = t.Object({
  activity: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Activity amount in milliunits format',
  }),
  balance: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Balance in milliunits format',
  }),
  budgeted: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Budgeted amount in milliunits format',
  }),
  category_group_id: t.String({ format: 'uuid' }),
  deleted: t.Boolean({
    description:
      'Whether or not the category has been deleted.  Deleted categories will only be included in delta requests.',
  }),
  goal_cadence: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The goal cadence',
    }),
  ),
  goal_cadence_frequency: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The goal cadence frequency',
    }),
  ),
  goal_creation_month: t.Optional(t.Date({ description: 'The month a goal was created' })),
  goal_day: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The day of the goal',
    }),
  ),
  goal_months_to_budget: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The number of months, including the current month, left in the current goal period.',
    }),
  ),
  goal_overall_funded: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The total amount funded towards the goal within the current goal period.',
    }),
  ),
  goal_overall_left: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The amount of funding still needed to complete the goal within the current goal period.',
    }),
  ),
  goal_percentage_complete: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The percentage completion of the goal',
    }),
  ),
  goal_target: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The goal target amount in milliunits',
    }),
  ),
  goal_target_month: t.Optional(
    t.Date({
      description:
        'The original target month for the goal to be completed.  Only some goal types specify this date.',
    }),
  ),
  goal_type: t.Optional(
    t.Union(
      [
        t.Literal('TB'),
        t.Literal('TBD'),
        t.Literal('MF'),
        t.Literal('NEED'),
        t.Literal('DEBT'),
        t.Null(),
      ],
      {
        description:
          "The type of goal, if the category has a goal (TB='Target Category Balance', TBD='Target Category Balance by Date', MF='Monthly Funding', NEED='Plan Your Spending')",
      },
    ),
  ),
  goal_under_funded: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        "The amount of funding still needed in the current month to stay on track towards completing the goal within the current goal period.  This amount will generally correspond to the 'Underfunded' amount in the web and mobile clients except when viewing a category with a Needed for Spending Goal in a future month.  The web and mobile clients will ignore any funding from a prior goal period when viewing category with a Needed for Spending Goal in a future month.",
    }),
  ),
  hidden: t.Boolean({ description: 'Whether or not the category is hidden' }),
  id: t.String({ format: 'uuid' }),
  name: t.String(),
  note: t.Optional(t.String()),
  original_category_group_id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'If category is hidden this is the id of the category group it originally belonged to before it was hidden.',
    }),
  ),
})

export const CategoryGroupSchema = t.Object({
  deleted: t.Boolean({
    description:
      'Whether or not the category group has been deleted.  Deleted category groups will only be included in delta requests.',
  }),
  hidden: t.Boolean({ description: 'Whether or not the category group is hidden' }),
  id: t.String({ format: 'uuid' }),
  name: t.String(),
})

export const MonthSummarySchema = t.Object({
  activity: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      "The total amount of transactions in the month, excluding those categorized to 'Inflow: Ready to Assign'",
  }),
  age_of_money: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The Age of Money as of the month',
    }),
  ),
  budgeted: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The total amount budgeted in the month',
  }),
  deleted: t.Boolean({
    description:
      'Whether or not the month has been deleted.  Deleted months will only be included in delta requests.',
  }),
  income: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      "The total amount of transactions categorized to 'Inflow: Ready to Assign' in the month",
  }),
  month: t.Date(),
  note: t.Optional(t.String()),
  to_be_budgeted: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: "The available amount for 'Ready to Assign'",
  }),
})

export const MonthDetailSchema = t.Intersect([
  MonthSummarySchema,
  t.Object({
    categories: t.Array(CategorySchema, {
      description:
        'The budget month categories.  Amounts (budgeted, activity, balance, etc.) are specific to the {month} parameter specified.',
    }),
  }),
])

export const PayeeLocationSchema = t.Object({
  deleted: t.Boolean({
    description:
      'Whether or not the payee location has been deleted.  Deleted payee locations will only be included in delta requests.',
  }),
  id: t.String({ format: 'uuid' }),
  latitude: t.String(),
  longitude: t.String(),
  payee_id: t.String({ format: 'uuid' }),
})

export const PayeeSchema = t.Object({
  deleted: t.Boolean({
    description:
      'Whether or not the payee has been deleted.  Deleted payees will only be included in delta requests.',
  }),
  id: t.String({ format: 'uuid' }),
  name: t.String(),
  transfer_account_id: t.Optional(
    t.String({
      description: 'If a transfer payee, the `account_id` to which this payee transfers to',
    }),
  ),
})

export const ScheduledSubTransactionSchema = t.Object({
  amount: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The scheduled subtransaction amount in milliunits format',
  }),
  category_id: t.Optional(t.String({ format: 'uuid' })),
  deleted: t.Boolean({
    description:
      'Whether or not the scheduled subtransaction has been deleted.  Deleted scheduled subtransactions will only be included in delta requests.',
  }),
  id: t.String({ format: 'uuid' }),
  memo: t.Optional(t.String()),
  payee_id: t.Optional(t.String({ format: 'uuid' })),
  scheduled_transaction_id: t.String({ format: 'uuid' }),
  transfer_account_id: t.Optional(
    t.String({
      format: 'uuid',
      description: 'If a transfer, the account_id which the scheduled subtransaction transfers to',
    }),
  ),
})

export const ScheduledTransactionSummarySchema = t.Object({
  account_id: t.String({ format: 'uuid' }),
  amount: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The scheduled transaction amount in milliunits format',
  }),
  category_id: t.Optional(t.String({ format: 'uuid' })),
  date_first: t.Date({
    description: 'The first date for which the Scheduled Transaction was scheduled.',
  }),
  date_next: t.Date({
    description: 'The next date for which the Scheduled Transaction is scheduled.',
  }),
  deleted: t.Boolean({
    description:
      'Whether or not the scheduled transaction has been deleted.  Deleted scheduled transactions will only be included in delta requests.',
  }),
  flag_color: t.Optional(
    t.Union(
      [
        t.Literal('red'),
        t.Literal('orange'),
        t.Literal('yellow'),
        t.Literal('green'),
        t.Literal('blue'),
        t.Literal('purple'),
        t.Null(),
      ],
      { description: 'The scheduled transaction flag' },
    ),
  ),
  frequency: t.UnionEnum(
    [
      'never',
      'daily',
      'weekly',
      'everyOtherWeek',
      'twiceAMonth',
      'every4Weeks',
      'monthly',
      'everyOtherMonth',
      'every3Months',
      'every4Months',
      'twiceAYear',
      'yearly',
      'everyOtherYear',
    ],
    { default: undefined },
  ),
  id: t.String({ format: 'uuid' }),
  memo: t.Optional(t.String()),
  payee_id: t.Optional(t.String({ format: 'uuid' })),
  transfer_account_id: t.Optional(
    t.String({
      format: 'uuid',
      description: 'If a transfer, the account_id which the scheduled transaction transfers to',
    }),
  ),
})

export const SubTransactionSchema = t.Object({
  amount: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The subtransaction amount in milliunits format',
  }),
  category_id: t.Optional(t.String({ format: 'uuid' })),
  category_name: t.Optional(t.String()),
  deleted: t.Boolean({
    description:
      'Whether or not the subtransaction has been deleted.  Deleted subtransactions will only be included in delta requests.',
  }),
  id: t.String(),
  memo: t.Optional(t.String()),
  payee_id: t.Optional(t.String({ format: 'uuid' })),
  payee_name: t.Optional(t.String()),
  transaction_id: t.String(),
  transfer_account_id: t.Optional(
    t.String({
      format: 'uuid',
      description: 'If a transfer, the account_id which the subtransaction transfers to',
    }),
  ),
  transfer_transaction_id: t.Optional(
    t.String({
      description: 'If a transfer, the id of transaction on the other side of the transfer',
    }),
  ),
})

export const TransactionSummarySchema = t.Object({
  account_id: t.String({ format: 'uuid' }),
  amount: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The transaction amount in milliunits format',
  }),
  approved: t.Boolean({ description: 'Whether or not the transaction is approved' }),
  category_id: t.Optional(t.String({ format: 'uuid' })),
  cleared: t.UnionEnum(['cleared', 'uncleared', 'reconciled'], {
    description: 'The cleared status of the transaction',
    default: undefined,
  }),
  date: t.Date({ description: 'The transaction date in ISO format (e.g. 2016-12-01)' }),
  debt_transaction_type: t.Optional(
    t.Union(
      [
        t.Literal('payment'),
        t.Literal('refund'),
        t.Literal('fee'),
        t.Literal('interest'),
        t.Literal('escrow'),
        t.Literal('balancedAdjustment'),
        t.Literal('credit'),
        t.Literal('charge'),
        t.Null(),
      ],
      {
        description:
          'If the transaction is a debt/loan account transaction, the type of transaction',
      },
    ),
  ),
  deleted: t.Boolean({
    description:
      'Whether or not the transaction has been deleted.  Deleted transactions will only be included in delta requests.',
  }),
  flag_color: t.Optional(
    t.Union(
      [
        t.Literal('red'),
        t.Literal('orange'),
        t.Literal('yellow'),
        t.Literal('green'),
        t.Literal('blue'),
        t.Literal('purple'),
        t.Null(),
      ],
      { description: 'The transaction flag' },
    ),
  ),
  id: t.String(),
  import_id: t.Optional(
    t.String({
      description:
        "If the transaction was imported, this field is a unique (by account) import identifier.  If this transaction was imported through File Based Import or Direct Import and not through the API, the import_id will have the format: 'YNAB:[milliunit_amount]:[iso_date]:[occurrence]'.  For example, a transaction dated 2015-12-30 in the amount of -$294.23 USD would have an import_id of 'YNAB:-294230:2015-12-30:1'.  If a second transaction on the same account was imported and had the same date and same amount, its import_id would be 'YNAB:-294230:2015-12-30:2'.",
    }),
  ),
  import_payee_name: t.Optional(
    t.String({
      maxLength: 200,
      description:
        'If the transaction was imported, the payee name that was used when importing and before applying any payee rename rules',
    }),
  ),
  import_payee_name_original: t.Optional(
    t.String({
      maxLength: 200,
      description:
        'If the transaction was imported, the original payee name as it appeared on the statement',
    }),
  ),
  matched_transaction_id: t.Optional(
    t.String({ description: 'If transaction is matched, the id of the matched transaction' }),
  ),
  memo: t.Optional(t.String()),
  payee_id: t.Optional(t.String({ format: 'uuid' })),
  transfer_account_id: t.Optional(
    t.String({
      format: 'uuid',
      description: 'If a transfer transaction, the account to which it transfers',
    }),
  ),
  transfer_transaction_id: t.Optional(
    t.String({
      description:
        'If a transfer transaction, the id of transaction on the other side of the transfer',
    }),
  ),
})

export const BudgetDetailSchema = t.Intersect([
  BudgetSummarySchema,
  t.Object({
    accounts: t.Optional(t.Array(AccountSchema)),
    categories: t.Optional(t.Array(CategorySchema)),
    category_groups: t.Optional(t.Array(CategoryGroupSchema)),
    months: t.Optional(t.Array(MonthDetailSchema)),
    payee_locations: t.Optional(t.Array(PayeeLocationSchema)),
    payees: t.Optional(t.Array(PayeeSchema)),
    scheduled_subtransactions: t.Optional(t.Array(ScheduledSubTransactionSchema)),
    scheduled_transactions: t.Optional(t.Array(ScheduledTransactionSummarySchema)),
    subtransactions: t.Optional(t.Array(SubTransactionSchema)),
    transactions: t.Optional(t.Array(TransactionSummarySchema)),
  }),
])

export const BudgetDetailResponseSchema = t.Object({
  data: t.Object({
    budget: BudgetDetailSchema,
    server_knowledge: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The knowledge of the server',
    }),
  }),
})

export const BudgetSettingsSchema = t.Object({
  currency_format: CurrencyFormatSchema,
  date_format: DateFormatSchema,
})

export const BudgetSettingsResponseSchema = t.Object({
  data: t.Object({ settings: BudgetSettingsSchema }),
})

export const BudgetSummaryResponseSchema = t.Object({
  data: t.Object({
    budgets: t.Array(BudgetSummarySchema),
    default_budget: t.Optional(BudgetSummarySchema),
  }),
})

export const BulkResponseSchema = t.Object({
  data: t.Object({
    bulk: t.Object({
      duplicate_import_ids: t.Array(t.String(), {
        description:
          'If any Transactions were not created because they had an `import_id` matching a transaction already on the same account, the specified import_id(s) will be included in this list.',
      }),
      transaction_ids: t.Array(t.String(), {
        description: 'The list of Transaction ids that were created.',
      }),
    }),
  }),
})

export const SaveSubTransactionSchema = t.Object({
  amount: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The subtransaction amount in milliunits format.',
  }),
  category_id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'The category for the subtransaction.  Credit Card Payment categories are not permitted and will be ignored if supplied.',
    }),
  ),
  memo: t.Optional(t.String({ maxLength: 200 })),
  payee_id: t.Optional(
    t.String({ format: 'uuid', description: 'The payee for the subtransaction.' }),
  ),
  payee_name: t.Optional(
    t.String({
      maxLength: 50,
      description:
        'The payee name.  If a `payee_name` value is provided and `payee_id` has a null value, the `payee_name` value will be used to resolve the payee by either (1) a matching payee rename rule (only if import_id is also specified on parent transaction) or (2) a payee with the same name or (3) creation of a new payee.',
    }),
  ),
})

export const SaveTransactionWithOptionalFieldsSchema = t.Object({
  account_id: t.Optional(t.String({ format: 'uuid' })),
  amount: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The transaction amount in milliunits format.  Split transaction amounts cannot be changed and if a different amount is supplied it will be ignored.',
    }),
  ),
  approved: t.Optional(
    t.Boolean({
      description:
        'Whether or not the transaction is approved.  If not supplied, transaction will be unapproved by default.',
    }),
  ),
  category_id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'The category for the transaction.  To configure a split transaction, you can specify null for `category_id` and provide a `subtransactions` array as part of the transaction object.  If an existing transaction is a split, the `category_id` cannot be changed.  Credit Card Payment categories are not permitted and will be ignored if supplied.',
    }),
  ),
  cleared: t.Optional(
    t.UnionEnum(['cleared', 'uncleared', 'reconciled'], {
      description: 'The cleared status of the transaction',
      default: undefined,
    }),
  ),
  date: t.Optional(
    t.Date({
      description:
        'The transaction date in ISO format (e.g. 2016-12-01).  Future dates (scheduled transactions) are not permitted.  Split transaction dates cannot be changed and if a different date is supplied it will be ignored.',
    }),
  ),
  flag_color: t.Optional(
    t.Union(
      [
        t.Literal('red'),
        t.Literal('orange'),
        t.Literal('yellow'),
        t.Literal('green'),
        t.Literal('blue'),
        t.Literal('purple'),
        t.Null(),
      ],
      { description: 'The transaction flag' },
    ),
  ),
  import_id: t.Optional(
    t.String({
      maxLength: 36,
      description:
        'If specified, the new transaction will be assigned this `import_id` and considered "imported".  We will also attempt to match this imported transaction to an existing "user-entered" transation on the same account, with the same amount, and with a date +/-10 days from the imported transaction date.<br><br>Transactions imported through File Based Import or Direct Import (not through the API) are assigned an import_id in the format: \'YNAB:[milliunit_amount]:[iso_date]:[occurrence]\'. For example, a transaction dated 2015-12-30 in the amount of -$294.23 USD would have an import_id of \'YNAB:-294230:2015-12-30:1\'.  If a second transaction on the same account was imported and had the same date and same amount, its import_id would be \'YNAB:-294230:2015-12-30:2\'.  Using a consistent format will prevent duplicates through Direct Import and File Based Import.<br><br>If import_id is omitted or specified as null, the transaction will be treated as a "user-entered" transaction. As such, it will be eligible to be matched against transactions later being imported (via DI, FBI, or API).',
    }),
  ),
  memo: t.Optional(t.String({ maxLength: 200 })),
  payee_id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'The payee for the transaction.  To create a transfer between two accounts, use the account transfer payee pointing to the target account.  Account transfer payees are specified as `tranfer_payee_id` on the account resource.',
    }),
  ),
  payee_name: t.Optional(
    t.String({
      maxLength: 50,
      description:
        'The payee name.  If a `payee_name` value is provided and `payee_id` has a null value, the `payee_name` value will be used to resolve the payee by either (1) a matching payee rename rule (only if `import_id` is also specified) or (2) a payee with the same name or (3) creation of a new payee.',
    }),
  ),
  subtransactions: t.Optional(
    t.Array(SaveSubTransactionSchema, {
      description:
        'An array of subtransactions to configure a transaction as a split.  Updating `subtransactions` on an existing split transaction is not supported.',
    }),
  ),
})

export const SaveTransactionSchema = t.Intersect([
  t.Unknown(),
  SaveTransactionWithOptionalFieldsSchema,
])

export const BulkTransactionsSchema = t.Object({ transactions: t.Array(SaveTransactionSchema) })

export const CategoryGroupWithCategoriesSchema = t.Intersect([
  CategoryGroupSchema,
  t.Object({
    categories: t.Array(CategorySchema, {
      description:
        'Category group categories.  Amounts (budgeted, activity, balance, etc.) are specific to the current budget month (UTC).',
    }),
  }),
])

export const CategoriesResponseSchema = t.Object({
  data: t.Object({
    category_groups: t.Array(CategoryGroupWithCategoriesSchema),
    server_knowledge: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The knowledge of the server',
    }),
  }),
})

export const CategoryResponseSchema = t.Object({ data: t.Object({ category: CategorySchema }) })

export const ErrorDetailSchema = t.Object({ detail: t.String(), id: t.String(), name: t.String() })

export const ErrorResponseSchema = t.Object({ error: ErrorDetailSchema })

export const HybridTransactionSchema = t.Intersect([
  TransactionSummarySchema,
  t.Object({
    account_name: t.String(),
    category_name: t.Optional(t.String()),
    parent_transaction_id: t.Optional(
      t.String({
        description:
          'For subtransaction types, this is the id of the parent transaction.  For transaction types, this id will be always be null.',
      }),
    ),
    payee_name: t.Optional(t.String()),
    type: t.UnionEnum(['transaction', 'subtransaction'], {
      description:
        'Whether the hybrid transaction represents a regular transaction or a subtransaction',
      default: undefined,
    }),
  }),
])

export const HybridTransactionsResponseSchema = t.Object({
  data: t.Object({
    server_knowledge: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The knowledge of the server',
      }),
    ),
    transactions: t.Array(HybridTransactionSchema),
  }),
})

export const MonthDetailResponseSchema = t.Object({ data: t.Object({ month: MonthDetailSchema }) })

export const MonthSummariesResponseSchema = t.Object({
  data: t.Object({
    months: t.Array(MonthSummarySchema),
    server_knowledge: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The knowledge of the server',
    }),
  }),
})

export const SaveMonthCategorySchema = t.Object({
  budgeted: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Budgeted amount in milliunits format',
  }),
})

export const PatchMonthCategoryWrapperSchema = t.Object({ category: SaveMonthCategorySchema })

export const SaveTransactionWithIdSchema = t.Intersect([
  t.Object({ id: t.Optional(t.String()) }),
  SaveTransactionWithOptionalFieldsSchema,
])

export const PatchTransactionsWrapperSchema = t.Object({
  transactions: t.Array(SaveTransactionWithIdSchema),
})

export const PayeeLocationResponseSchema = t.Object({
  data: t.Object({ payee_location: PayeeLocationSchema }),
})

export const PayeeLocationsResponseSchema = t.Object({
  data: t.Object({ payee_locations: t.Array(PayeeLocationSchema) }),
})

export const PayeeResponseSchema = t.Object({ data: t.Object({ payee: PayeeSchema }) })

export const PayeesResponseSchema = t.Object({
  data: t.Object({
    payees: t.Array(PayeeSchema),
    server_knowledge: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The knowledge of the server',
    }),
  }),
})

export const SaveAccountSchema = t.Object({
  balance: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The current balance of the account in milliunits format',
  }),
  name: t.String({ description: 'The name of the account' }),
  type: AccountTypeSchema,
})

export const PostAccountWrapperSchema = t.Object({ account: SaveAccountSchema })

export const PostTransactionsWrapperSchema = t.Object({
  transaction: t.Optional(SaveTransactionSchema),
  transactions: t.Optional(t.Array(SaveTransactionSchema)),
})

export const PutTransactionWrapperSchema = t.Object({ transaction: SaveTransactionSchema })

export const SaveCategoryResponseSchema = t.Object({
  data: t.Object({
    category: CategorySchema,
    server_knowledge: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The knowledge of the server',
    }),
  }),
})

export const TransactionDetailSchema = t.Intersect([
  TransactionSummarySchema,
  t.Object({
    account_name: t.String(),
    category_name: t.Optional(t.String()),
    payee_name: t.Optional(t.String()),
    subtransactions: t.Array(SubTransactionSchema, {
      description: 'If a split transaction, the subtransactions.',
    }),
  }),
])

export const SaveTransactionsResponseSchema = t.Object({
  data: t.Object({
    duplicate_import_ids: t.Optional(
      t.Array(t.String(), {
        description:
          'If multiple transactions were specified, a list of import_ids that were not created because of an existing `import_id` found on the same account',
      }),
    ),
    server_knowledge: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The knowledge of the server',
    }),
    transaction: t.Optional(TransactionDetailSchema),
    transaction_ids: t.Array(t.String(), { description: 'The transaction ids that were saved' }),
    transactions: t.Optional(
      t.Array(TransactionDetailSchema, {
        description: 'If multiple transactions were specified, the transactions that were saved',
      }),
    ),
  }),
})

export const ScheduledTransactionDetailSchema = t.Intersect([
  ScheduledTransactionSummarySchema,
  t.Object({
    account_name: t.String(),
    category_name: t.Optional(t.String()),
    payee_name: t.Optional(t.String()),
    subtransactions: t.Array(ScheduledSubTransactionSchema, {
      description: 'If a split scheduled transaction, the subtransactions.',
    }),
  }),
])

export const ScheduledTransactionResponseSchema = t.Object({
  data: t.Object({ scheduled_transaction: ScheduledTransactionDetailSchema }),
})

export const ScheduledTransactionsResponseSchema = t.Object({
  data: t.Object({
    scheduled_transactions: t.Array(ScheduledTransactionDetailSchema),
    server_knowledge: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The knowledge of the server',
    }),
  }),
})

export const TransactionResponseSchema = t.Object({
  data: t.Object({ transaction: TransactionDetailSchema }),
})

export const TransactionsImportResponseSchema = t.Object({
  data: t.Object({
    transaction_ids: t.Array(t.String(), {
      description: 'The list of transaction ids that were imported.',
    }),
  }),
})

export const TransactionsResponseSchema = t.Object({
  data: t.Object({
    server_knowledge: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The knowledge of the server',
    }),
    transactions: t.Array(TransactionDetailSchema),
  }),
})

export const UserSchema = t.Object({ id: t.String({ format: 'uuid' }) })

export const UserResponseSchema = t.Object({ data: t.Object({ user: UserSchema }) })
