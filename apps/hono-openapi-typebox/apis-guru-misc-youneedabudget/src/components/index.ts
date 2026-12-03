import { Type, type Static } from 'typebox'

export const LoanAccountPeriodicValueSchema = Type.Record(Type.String(), Type.Integer(), {
  ref: 'LoanAccountPeriodicValue',
})

export type LoanAccountPeriodicValue = Static<typeof LoanAccountPeriodicValueSchema>

export const AccountTypeSchema = Type.Union(
  [
    Type.Literal('checking'),
    Type.Literal('savings'),
    Type.Literal('cash'),
    Type.Literal('creditCard'),
    Type.Literal('lineOfCredit'),
    Type.Literal('otherAsset'),
    Type.Literal('otherLiability'),
    Type.Literal('mortgage'),
    Type.Literal('autoLoan'),
    Type.Literal('studentLoan'),
    Type.Literal('personalLoan'),
    Type.Literal('medicalDebt'),
    Type.Literal('otherDebt'),
  ],
  { ref: 'AccountType', description: 'The type of account' },
)

export type AccountType = Static<typeof AccountTypeSchema>

export const AccountSchema = Type.Object(
  {
    balance: Type.Integer({
      description: 'The current balance of the account in milliunits format',
    }),
    cleared_balance: Type.Integer({
      description: 'The current cleared balance of the account in milliunits format',
    }),
    closed: Type.Boolean({ description: 'Whether this account is closed or not' }),
    debt_escrow_amounts: Type.Optional(LoanAccountPeriodicValueSchema),
    debt_interest_rates: Type.Optional(LoanAccountPeriodicValueSchema),
    debt_minimum_payments: Type.Optional(LoanAccountPeriodicValueSchema),
    debt_original_balance: Type.Optional(
      Type.Integer({
        description: 'The original debt/loan account balance, specified in milliunits format.',
      }),
    ),
    deleted: Type.Boolean({
      description:
        'Whether or not the account has been deleted.  Deleted accounts will only be included in delta requests.',
    }),
    direct_import_in_error: Type.Optional(
      Type.Boolean({
        description:
          'If an account linked to a financial institution (direct_import_linked=true) and the linked connection is not in a healthy state, this will be true.',
      }),
    ),
    direct_import_linked: Type.Optional(
      Type.Boolean({
        description:
          'Whether or not the account is linked to a financial institution for automatic transaction import.',
      }),
    ),
    id: Type.String({ format: 'uuid' }),
    last_reconciled_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'A date/time specifying when the account was last reconciled.',
      }),
    ),
    name: Type.String(),
    note: Type.Optional(Type.String()),
    on_budget: Type.Boolean({ description: 'Whether this account is on budget or not' }),
    transfer_payee_id: Type.String({
      format: 'uuid',
      description: 'The payee id which should be used when transferring to this account',
    }),
    type: AccountTypeSchema,
    uncleared_balance: Type.Integer({
      description: 'The current uncleared balance of the account in milliunits format',
    }),
  },
  { ref: 'Account' },
)

export type Account = Static<typeof AccountSchema>

export const AccountResponseSchema = Type.Object(
  { data: Type.Object({ account: AccountSchema }) },
  { ref: 'AccountResponse' },
)

export type AccountResponse = Static<typeof AccountResponseSchema>

export const AccountsResponseSchema = Type.Object(
  {
    data: Type.Object({
      accounts: Type.Array(AccountSchema),
      server_knowledge: Type.Integer({ description: 'The knowledge of the server' }),
    }),
  },
  { ref: 'AccountsResponse' },
)

export type AccountsResponse = Static<typeof AccountsResponseSchema>

export const CurrencyFormatSchema = Type.Object(
  {
    currency_symbol: Type.String(),
    decimal_digits: Type.Integer(),
    decimal_separator: Type.String(),
    display_symbol: Type.Boolean(),
    example_format: Type.String(),
    group_separator: Type.String(),
    iso_code: Type.String(),
    symbol_first: Type.Boolean(),
  },
  {
    ref: 'CurrencyFormat',
    description:
      'The currency format setting for the budget.  In some cases the format will not be available and will be specified as null.',
  },
)

export type CurrencyFormat = Static<typeof CurrencyFormatSchema>

export const DateFormatSchema = Type.Object(
  { format: Type.String() },
  {
    ref: 'DateFormat',
    description:
      'The date format setting for the budget.  In some cases the format will not be available and will be specified as null.',
  },
)

export type DateFormat = Static<typeof DateFormatSchema>

export const BudgetSummarySchema = Type.Object(
  {
    accounts: Type.Optional(
      Type.Array(AccountSchema, {
        description:
          'The budget accounts (only included if `include_accounts=true` specified as query parameter)',
      }),
    ),
    currency_format: Type.Optional(CurrencyFormatSchema),
    date_format: Type.Optional(DateFormatSchema),
    first_month: Type.Optional(
      Type.String({ format: 'date', description: 'The earliest budget month' }),
    ),
    id: Type.String({ format: 'uuid' }),
    last_modified_on: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The last time any changes were made to the budget from either a web or mobile client',
      }),
    ),
    last_month: Type.Optional(
      Type.String({ format: 'date', description: 'The latest budget month' }),
    ),
    name: Type.String(),
  },
  { ref: 'BudgetSummary' },
)

export type BudgetSummary = Static<typeof BudgetSummarySchema>

export const CategorySchema = Type.Object(
  {
    activity: Type.Integer({ description: 'Activity amount in milliunits format' }),
    balance: Type.Integer({ description: 'Balance in milliunits format' }),
    budgeted: Type.Integer({ description: 'Budgeted amount in milliunits format' }),
    category_group_id: Type.String({ format: 'uuid' }),
    deleted: Type.Boolean({
      description:
        'Whether or not the category has been deleted.  Deleted categories will only be included in delta requests.',
    }),
    goal_cadence: Type.Optional(Type.Integer({ description: 'The goal cadence' })),
    goal_cadence_frequency: Type.Optional(
      Type.Integer({ description: 'The goal cadence frequency' }),
    ),
    goal_creation_month: Type.Optional(
      Type.String({ format: 'date', description: 'The month a goal was created' }),
    ),
    goal_day: Type.Optional(Type.Integer({ description: 'The day of the goal' })),
    goal_months_to_budget: Type.Optional(
      Type.Integer({
        description:
          'The number of months, including the current month, left in the current goal period.',
      }),
    ),
    goal_overall_funded: Type.Optional(
      Type.Integer({
        description: 'The total amount funded towards the goal within the current goal period.',
      }),
    ),
    goal_overall_left: Type.Optional(
      Type.Integer({
        description:
          'The amount of funding still needed to complete the goal within the current goal period.',
      }),
    ),
    goal_percentage_complete: Type.Optional(
      Type.Integer({ description: 'The percentage completion of the goal' }),
    ),
    goal_target: Type.Optional(
      Type.Integer({ description: 'The goal target amount in milliunits' }),
    ),
    goal_target_month: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The original target month for the goal to be completed.  Only some goal types specify this date.',
      }),
    ),
    goal_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('TB'),
          Type.Literal('TBD'),
          Type.Literal('MF'),
          Type.Literal('NEED'),
          Type.Literal('DEBT'),
          Type.Null(),
        ],
        {
          description:
            "The type of goal, if the category has a goal (TB='Target Category Balance', TBD='Target Category Balance by Date', MF='Monthly Funding', NEED='Plan Your Spending')",
        },
      ),
    ),
    goal_under_funded: Type.Optional(
      Type.Integer({
        description:
          "The amount of funding still needed in the current month to stay on track towards completing the goal within the current goal period.  This amount will generally correspond to the 'Underfunded' amount in the web and mobile clients except when viewing a category with a Needed for Spending Goal in a future month.  The web and mobile clients will ignore any funding from a prior goal period when viewing category with a Needed for Spending Goal in a future month.",
      }),
    ),
    hidden: Type.Boolean({ description: 'Whether or not the category is hidden' }),
    id: Type.String({ format: 'uuid' }),
    name: Type.String(),
    note: Type.Optional(Type.String()),
    original_category_group_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'If category is hidden this is the id of the category group it originally belonged to before it was hidden.',
      }),
    ),
  },
  { ref: 'Category' },
)

export type Category = Static<typeof CategorySchema>

export const CategoryGroupSchema = Type.Object(
  {
    deleted: Type.Boolean({
      description:
        'Whether or not the category group has been deleted.  Deleted category groups will only be included in delta requests.',
    }),
    hidden: Type.Boolean({ description: 'Whether or not the category group is hidden' }),
    id: Type.String({ format: 'uuid' }),
    name: Type.String(),
  },
  { ref: 'CategoryGroup' },
)

export type CategoryGroup = Static<typeof CategoryGroupSchema>

export const MonthSummarySchema = Type.Object(
  {
    activity: Type.Integer({
      description:
        "The total amount of transactions in the month, excluding those categorized to 'Inflow: Ready to Assign'",
    }),
    age_of_money: Type.Optional(Type.Integer({ description: 'The Age of Money as of the month' })),
    budgeted: Type.Integer({ description: 'The total amount budgeted in the month' }),
    deleted: Type.Boolean({
      description:
        'Whether or not the month has been deleted.  Deleted months will only be included in delta requests.',
    }),
    income: Type.Integer({
      description:
        "The total amount of transactions categorized to 'Inflow: Ready to Assign' in the month",
    }),
    month: Type.String({ format: 'date' }),
    note: Type.Optional(Type.String()),
    to_be_budgeted: Type.Integer({ description: "The available amount for 'Ready to Assign'" }),
  },
  { ref: 'MonthSummary' },
)

export type MonthSummary = Static<typeof MonthSummarySchema>

export const MonthDetailSchema = Type.Intersect(
  [
    MonthSummarySchema,
    Type.Object({
      categories: Type.Array(CategorySchema, {
        description:
          'The budget month categories.  Amounts (budgeted, activity, balance, etc.) are specific to the {month} parameter specified.',
      }),
    }),
  ],
  { ref: 'MonthDetail' },
)

export type MonthDetail = Static<typeof MonthDetailSchema>

export const PayeeLocationSchema = Type.Object(
  {
    deleted: Type.Boolean({
      description:
        'Whether or not the payee location has been deleted.  Deleted payee locations will only be included in delta requests.',
    }),
    id: Type.String({ format: 'uuid' }),
    latitude: Type.String(),
    longitude: Type.String(),
    payee_id: Type.String({ format: 'uuid' }),
  },
  { ref: 'PayeeLocation' },
)

export type PayeeLocation = Static<typeof PayeeLocationSchema>

export const PayeeSchema = Type.Object(
  {
    deleted: Type.Boolean({
      description:
        'Whether or not the payee has been deleted.  Deleted payees will only be included in delta requests.',
    }),
    id: Type.String({ format: 'uuid' }),
    name: Type.String(),
    transfer_account_id: Type.Optional(
      Type.String({
        description: 'If a transfer payee, the `account_id` to which this payee transfers to',
      }),
    ),
  },
  { ref: 'Payee' },
)

export type Payee = Static<typeof PayeeSchema>

export const ScheduledSubTransactionSchema = Type.Object(
  {
    amount: Type.Integer({
      description: 'The scheduled subtransaction amount in milliunits format',
    }),
    category_id: Type.Optional(Type.String({ format: 'uuid' })),
    deleted: Type.Boolean({
      description:
        'Whether or not the scheduled subtransaction has been deleted.  Deleted scheduled subtransactions will only be included in delta requests.',
    }),
    id: Type.String({ format: 'uuid' }),
    memo: Type.Optional(Type.String()),
    payee_id: Type.Optional(Type.String({ format: 'uuid' })),
    scheduled_transaction_id: Type.String({ format: 'uuid' }),
    transfer_account_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'If a transfer, the account_id which the scheduled subtransaction transfers to',
      }),
    ),
  },
  { ref: 'ScheduledSubTransaction' },
)

export type ScheduledSubTransaction = Static<typeof ScheduledSubTransactionSchema>

export const ScheduledTransactionSummarySchema = Type.Object(
  {
    account_id: Type.String({ format: 'uuid' }),
    amount: Type.Integer({ description: 'The scheduled transaction amount in milliunits format' }),
    category_id: Type.Optional(Type.String({ format: 'uuid' })),
    date_first: Type.String({
      format: 'date',
      description: 'The first date for which the Scheduled Transaction was scheduled.',
    }),
    date_next: Type.String({
      format: 'date',
      description: 'The next date for which the Scheduled Transaction is scheduled.',
    }),
    deleted: Type.Boolean({
      description:
        'Whether or not the scheduled transaction has been deleted.  Deleted scheduled transactions will only be included in delta requests.',
    }),
    flag_color: Type.Optional(
      Type.Union(
        [
          Type.Literal('red'),
          Type.Literal('orange'),
          Type.Literal('yellow'),
          Type.Literal('green'),
          Type.Literal('blue'),
          Type.Literal('purple'),
          Type.Null(),
        ],
        { description: 'The scheduled transaction flag' },
      ),
    ),
    frequency: Type.Union([
      Type.Literal('never'),
      Type.Literal('daily'),
      Type.Literal('weekly'),
      Type.Literal('everyOtherWeek'),
      Type.Literal('twiceAMonth'),
      Type.Literal('every4Weeks'),
      Type.Literal('monthly'),
      Type.Literal('everyOtherMonth'),
      Type.Literal('every3Months'),
      Type.Literal('every4Months'),
      Type.Literal('twiceAYear'),
      Type.Literal('yearly'),
      Type.Literal('everyOtherYear'),
    ]),
    id: Type.String({ format: 'uuid' }),
    memo: Type.Optional(Type.String()),
    payee_id: Type.Optional(Type.String({ format: 'uuid' })),
    transfer_account_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'If a transfer, the account_id which the scheduled transaction transfers to',
      }),
    ),
  },
  { ref: 'ScheduledTransactionSummary' },
)

export type ScheduledTransactionSummary = Static<typeof ScheduledTransactionSummarySchema>

export const SubTransactionSchema = Type.Object(
  {
    amount: Type.Integer({ description: 'The subtransaction amount in milliunits format' }),
    category_id: Type.Optional(Type.String({ format: 'uuid' })),
    category_name: Type.Optional(Type.String()),
    deleted: Type.Boolean({
      description:
        'Whether or not the subtransaction has been deleted.  Deleted subtransactions will only be included in delta requests.',
    }),
    id: Type.String(),
    memo: Type.Optional(Type.String()),
    payee_id: Type.Optional(Type.String({ format: 'uuid' })),
    payee_name: Type.Optional(Type.String()),
    transaction_id: Type.String(),
    transfer_account_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'If a transfer, the account_id which the subtransaction transfers to',
      }),
    ),
    transfer_transaction_id: Type.Optional(
      Type.String({
        description: 'If a transfer, the id of transaction on the other side of the transfer',
      }),
    ),
  },
  { ref: 'SubTransaction' },
)

export type SubTransaction = Static<typeof SubTransactionSchema>

export const TransactionSummarySchema = Type.Object(
  {
    account_id: Type.String({ format: 'uuid' }),
    amount: Type.Integer({ description: 'The transaction amount in milliunits format' }),
    approved: Type.Boolean({ description: 'Whether or not the transaction is approved' }),
    category_id: Type.Optional(Type.String({ format: 'uuid' })),
    cleared: Type.Union(
      [Type.Literal('cleared'), Type.Literal('uncleared'), Type.Literal('reconciled')],
      { description: 'The cleared status of the transaction' },
    ),
    date: Type.String({
      format: 'date',
      description: 'The transaction date in ISO format (e.g. 2016-12-01)',
    }),
    debt_transaction_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('payment'),
          Type.Literal('refund'),
          Type.Literal('fee'),
          Type.Literal('interest'),
          Type.Literal('escrow'),
          Type.Literal('balancedAdjustment'),
          Type.Literal('credit'),
          Type.Literal('charge'),
          Type.Null(),
        ],
        {
          description:
            'If the transaction is a debt/loan account transaction, the type of transaction',
        },
      ),
    ),
    deleted: Type.Boolean({
      description:
        'Whether or not the transaction has been deleted.  Deleted transactions will only be included in delta requests.',
    }),
    flag_color: Type.Optional(
      Type.Union(
        [
          Type.Literal('red'),
          Type.Literal('orange'),
          Type.Literal('yellow'),
          Type.Literal('green'),
          Type.Literal('blue'),
          Type.Literal('purple'),
          Type.Null(),
        ],
        { description: 'The transaction flag' },
      ),
    ),
    id: Type.String(),
    import_id: Type.Optional(
      Type.String({
        description:
          "If the transaction was imported, this field is a unique (by account) import identifier.  If this transaction was imported through File Based Import or Direct Import and not through the API, the import_id will have the format: 'YNAB:[milliunit_amount]:[iso_date]:[occurrence]'.  For example, a transaction dated 2015-12-30 in the amount of -$294.23 USD would have an import_id of 'YNAB:-294230:2015-12-30:1'.  If a second transaction on the same account was imported and had the same date and same amount, its import_id would be 'YNAB:-294230:2015-12-30:2'.",
      }),
    ),
    import_payee_name: Type.Optional(
      Type.String({
        maxLength: 200,
        description:
          'If the transaction was imported, the payee name that was used when importing and before applying any payee rename rules',
      }),
    ),
    import_payee_name_original: Type.Optional(
      Type.String({
        maxLength: 200,
        description:
          'If the transaction was imported, the original payee name as it appeared on the statement',
      }),
    ),
    matched_transaction_id: Type.Optional(
      Type.String({ description: 'If transaction is matched, the id of the matched transaction' }),
    ),
    memo: Type.Optional(Type.String()),
    payee_id: Type.Optional(Type.String({ format: 'uuid' })),
    transfer_account_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'If a transfer transaction, the account to which it transfers',
      }),
    ),
    transfer_transaction_id: Type.Optional(
      Type.String({
        description:
          'If a transfer transaction, the id of transaction on the other side of the transfer',
      }),
    ),
  },
  { ref: 'TransactionSummary' },
)

export type TransactionSummary = Static<typeof TransactionSummarySchema>

export const BudgetDetailSchema = Type.Intersect(
  [
    BudgetSummarySchema,
    Type.Object({
      accounts: Type.Optional(Type.Array(AccountSchema)),
      categories: Type.Optional(Type.Array(CategorySchema)),
      category_groups: Type.Optional(Type.Array(CategoryGroupSchema)),
      months: Type.Optional(Type.Array(MonthDetailSchema)),
      payee_locations: Type.Optional(Type.Array(PayeeLocationSchema)),
      payees: Type.Optional(Type.Array(PayeeSchema)),
      scheduled_subtransactions: Type.Optional(Type.Array(ScheduledSubTransactionSchema)),
      scheduled_transactions: Type.Optional(Type.Array(ScheduledTransactionSummarySchema)),
      subtransactions: Type.Optional(Type.Array(SubTransactionSchema)),
      transactions: Type.Optional(Type.Array(TransactionSummarySchema)),
    }),
  ],
  { ref: 'BudgetDetail' },
)

export type BudgetDetail = Static<typeof BudgetDetailSchema>

export const BudgetDetailResponseSchema = Type.Object(
  {
    data: Type.Object({
      budget: BudgetDetailSchema,
      server_knowledge: Type.Integer({ description: 'The knowledge of the server' }),
    }),
  },
  { ref: 'BudgetDetailResponse' },
)

export type BudgetDetailResponse = Static<typeof BudgetDetailResponseSchema>

export const BudgetSettingsSchema = Type.Object(
  { currency_format: CurrencyFormatSchema, date_format: DateFormatSchema },
  { ref: 'BudgetSettings' },
)

export type BudgetSettings = Static<typeof BudgetSettingsSchema>

export const BudgetSettingsResponseSchema = Type.Object(
  { data: Type.Object({ settings: BudgetSettingsSchema }) },
  { ref: 'BudgetSettingsResponse' },
)

export type BudgetSettingsResponse = Static<typeof BudgetSettingsResponseSchema>

export const BudgetSummaryResponseSchema = Type.Object(
  {
    data: Type.Object({
      budgets: Type.Array(BudgetSummarySchema),
      default_budget: Type.Optional(BudgetSummarySchema),
    }),
  },
  { ref: 'BudgetSummaryResponse' },
)

export type BudgetSummaryResponse = Static<typeof BudgetSummaryResponseSchema>

export const BulkResponseSchema = Type.Object(
  {
    data: Type.Object({
      bulk: Type.Object({
        duplicate_import_ids: Type.Array(Type.String(), {
          description:
            'If any Transactions were not created because they had an `import_id` matching a transaction already on the same account, the specified import_id(s) will be included in this list.',
        }),
        transaction_ids: Type.Array(Type.String(), {
          description: 'The list of Transaction ids that were created.',
        }),
      }),
    }),
  },
  { ref: 'BulkResponse' },
)

export type BulkResponse = Static<typeof BulkResponseSchema>

export const SaveSubTransactionSchema = Type.Object(
  {
    amount: Type.Integer({ description: 'The subtransaction amount in milliunits format.' }),
    category_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The category for the subtransaction.  Credit Card Payment categories are not permitted and will be ignored if supplied.',
      }),
    ),
    memo: Type.Optional(Type.String({ maxLength: 200 })),
    payee_id: Type.Optional(
      Type.String({ format: 'uuid', description: 'The payee for the subtransaction.' }),
    ),
    payee_name: Type.Optional(
      Type.String({
        maxLength: 50,
        description:
          'The payee name.  If a `payee_name` value is provided and `payee_id` has a null value, the `payee_name` value will be used to resolve the payee by either (1) a matching payee rename rule (only if import_id is also specified on parent transaction) or (2) a payee with the same name or (3) creation of a new payee.',
      }),
    ),
  },
  { ref: 'SaveSubTransaction' },
)

export type SaveSubTransaction = Static<typeof SaveSubTransactionSchema>

export const SaveTransactionWithOptionalFieldsSchema = Type.Object(
  {
    account_id: Type.Optional(Type.String({ format: 'uuid' })),
    amount: Type.Optional(
      Type.Integer({
        description:
          'The transaction amount in milliunits format.  Split transaction amounts cannot be changed and if a different amount is supplied it will be ignored.',
      }),
    ),
    approved: Type.Optional(
      Type.Boolean({
        description:
          'Whether or not the transaction is approved.  If not supplied, transaction will be unapproved by default.',
      }),
    ),
    category_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The category for the transaction.  To configure a split transaction, you can specify null for `category_id` and provide a `subtransactions` array as part of the transaction object.  If an existing transaction is a split, the `category_id` cannot be changed.  Credit Card Payment categories are not permitted and will be ignored if supplied.',
      }),
    ),
    cleared: Type.Optional(
      Type.Union([Type.Literal('cleared'), Type.Literal('uncleared'), Type.Literal('reconciled')], {
        description: 'The cleared status of the transaction',
      }),
    ),
    date: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The transaction date in ISO format (e.g. 2016-12-01).  Future dates (scheduled transactions) are not permitted.  Split transaction dates cannot be changed and if a different date is supplied it will be ignored.',
      }),
    ),
    flag_color: Type.Optional(
      Type.Union(
        [
          Type.Literal('red'),
          Type.Literal('orange'),
          Type.Literal('yellow'),
          Type.Literal('green'),
          Type.Literal('blue'),
          Type.Literal('purple'),
          Type.Null(),
        ],
        { description: 'The transaction flag' },
      ),
    ),
    import_id: Type.Optional(
      Type.String({
        maxLength: 36,
        description:
          'If specified, the new transaction will be assigned this `import_id` and considered "imported".  We will also attempt to match this imported transaction to an existing "user-entered" transation on the same account, with the same amount, and with a date +/-10 days from the imported transaction date.<br><br>Transactions imported through File Based Import or Direct Import (not through the API) are assigned an import_id in the format: \'YNAB:[milliunit_amount]:[iso_date]:[occurrence]\'. For example, a transaction dated 2015-12-30 in the amount of -$294.23 USD would have an import_id of \'YNAB:-294230:2015-12-30:1\'.  If a second transaction on the same account was imported and had the same date and same amount, its import_id would be \'YNAB:-294230:2015-12-30:2\'.  Using a consistent format will prevent duplicates through Direct Import and File Based Import.<br><br>If import_id is omitted or specified as null, the transaction will be treated as a "user-entered" transaction. As such, it will be eligible to be matched against transactions later being imported (via DI, FBI, or API).',
      }),
    ),
    memo: Type.Optional(Type.String({ maxLength: 200 })),
    payee_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The payee for the transaction.  To create a transfer between two accounts, use the account transfer payee pointing to the target account.  Account transfer payees are specified as `tranfer_payee_id` on the account resource.',
      }),
    ),
    payee_name: Type.Optional(
      Type.String({
        maxLength: 50,
        description:
          'The payee name.  If a `payee_name` value is provided and `payee_id` has a null value, the `payee_name` value will be used to resolve the payee by either (1) a matching payee rename rule (only if `import_id` is also specified) or (2) a payee with the same name or (3) creation of a new payee.',
      }),
    ),
    subtransactions: Type.Optional(
      Type.Array(SaveSubTransactionSchema, {
        description:
          'An array of subtransactions to configure a transaction as a split.  Updating `subtransactions` on an existing split transaction is not supported.',
      }),
    ),
  },
  { ref: 'SaveTransactionWithOptionalFields' },
)

export type SaveTransactionWithOptionalFields = Static<
  typeof SaveTransactionWithOptionalFieldsSchema
>

export const SaveTransactionSchema = Type.Intersect(
  [Type.Any(), SaveTransactionWithOptionalFieldsSchema],
  { ref: 'SaveTransaction' },
)

export type SaveTransaction = Static<typeof SaveTransactionSchema>

export const BulkTransactionsSchema = Type.Object(
  { transactions: Type.Array(SaveTransactionSchema) },
  { ref: 'BulkTransactions' },
)

export type BulkTransactions = Static<typeof BulkTransactionsSchema>

export const CategoryGroupWithCategoriesSchema = Type.Intersect(
  [
    CategoryGroupSchema,
    Type.Object({
      categories: Type.Array(CategorySchema, {
        description:
          'Category group categories.  Amounts (budgeted, activity, balance, etc.) are specific to the current budget month (UTC).',
      }),
    }),
  ],
  { ref: 'CategoryGroupWithCategories' },
)

export type CategoryGroupWithCategories = Static<typeof CategoryGroupWithCategoriesSchema>

export const CategoriesResponseSchema = Type.Object(
  {
    data: Type.Object({
      category_groups: Type.Array(CategoryGroupWithCategoriesSchema),
      server_knowledge: Type.Integer({ description: 'The knowledge of the server' }),
    }),
  },
  { ref: 'CategoriesResponse' },
)

export type CategoriesResponse = Static<typeof CategoriesResponseSchema>

export const CategoryResponseSchema = Type.Object(
  { data: Type.Object({ category: CategorySchema }) },
  { ref: 'CategoryResponse' },
)

export type CategoryResponse = Static<typeof CategoryResponseSchema>

export const ErrorDetailSchema = Type.Object(
  { detail: Type.String(), id: Type.String(), name: Type.String() },
  { ref: 'ErrorDetail' },
)

export type ErrorDetail = Static<typeof ErrorDetailSchema>

export const ErrorResponseSchema = Type.Object(
  { error: ErrorDetailSchema },
  { ref: 'ErrorResponse' },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const HybridTransactionSchema = Type.Intersect(
  [
    TransactionSummarySchema,
    Type.Object({
      account_name: Type.String(),
      category_name: Type.Optional(Type.String()),
      parent_transaction_id: Type.Optional(
        Type.String({
          description:
            'For subtransaction types, this is the id of the parent transaction.  For transaction types, this id will be always be null.',
        }),
      ),
      payee_name: Type.Optional(Type.String()),
      type: Type.Union([Type.Literal('transaction'), Type.Literal('subtransaction')], {
        description:
          'Whether the hybrid transaction represents a regular transaction or a subtransaction',
      }),
    }),
  ],
  { ref: 'HybridTransaction' },
)

export type HybridTransaction = Static<typeof HybridTransactionSchema>

export const HybridTransactionsResponseSchema = Type.Object(
  {
    data: Type.Object({
      server_knowledge: Type.Optional(Type.Integer({ description: 'The knowledge of the server' })),
      transactions: Type.Array(HybridTransactionSchema),
    }),
  },
  { ref: 'HybridTransactionsResponse' },
)

export type HybridTransactionsResponse = Static<typeof HybridTransactionsResponseSchema>

export const MonthDetailResponseSchema = Type.Object(
  { data: Type.Object({ month: MonthDetailSchema }) },
  { ref: 'MonthDetailResponse' },
)

export type MonthDetailResponse = Static<typeof MonthDetailResponseSchema>

export const MonthSummariesResponseSchema = Type.Object(
  {
    data: Type.Object({
      months: Type.Array(MonthSummarySchema),
      server_knowledge: Type.Integer({ description: 'The knowledge of the server' }),
    }),
  },
  { ref: 'MonthSummariesResponse' },
)

export type MonthSummariesResponse = Static<typeof MonthSummariesResponseSchema>

export const SaveMonthCategorySchema = Type.Object(
  { budgeted: Type.Integer({ description: 'Budgeted amount in milliunits format' }) },
  { ref: 'SaveMonthCategory' },
)

export type SaveMonthCategory = Static<typeof SaveMonthCategorySchema>

export const PatchMonthCategoryWrapperSchema = Type.Object(
  { category: SaveMonthCategorySchema },
  { ref: 'PatchMonthCategoryWrapper' },
)

export type PatchMonthCategoryWrapper = Static<typeof PatchMonthCategoryWrapperSchema>

export const SaveTransactionWithIdSchema = Type.Intersect(
  [Type.Object({ id: Type.Optional(Type.String()) }), SaveTransactionWithOptionalFieldsSchema],
  { ref: 'SaveTransactionWithId' },
)

export type SaveTransactionWithId = Static<typeof SaveTransactionWithIdSchema>

export const PatchTransactionsWrapperSchema = Type.Object(
  { transactions: Type.Array(SaveTransactionWithIdSchema) },
  { ref: 'PatchTransactionsWrapper' },
)

export type PatchTransactionsWrapper = Static<typeof PatchTransactionsWrapperSchema>

export const PayeeLocationResponseSchema = Type.Object(
  { data: Type.Object({ payee_location: PayeeLocationSchema }) },
  { ref: 'PayeeLocationResponse' },
)

export type PayeeLocationResponse = Static<typeof PayeeLocationResponseSchema>

export const PayeeLocationsResponseSchema = Type.Object(
  { data: Type.Object({ payee_locations: Type.Array(PayeeLocationSchema) }) },
  { ref: 'PayeeLocationsResponse' },
)

export type PayeeLocationsResponse = Static<typeof PayeeLocationsResponseSchema>

export const PayeeResponseSchema = Type.Object(
  { data: Type.Object({ payee: PayeeSchema }) },
  { ref: 'PayeeResponse' },
)

export type PayeeResponse = Static<typeof PayeeResponseSchema>

export const PayeesResponseSchema = Type.Object(
  {
    data: Type.Object({
      payees: Type.Array(PayeeSchema),
      server_knowledge: Type.Integer({ description: 'The knowledge of the server' }),
    }),
  },
  { ref: 'PayeesResponse' },
)

export type PayeesResponse = Static<typeof PayeesResponseSchema>

export const SaveAccountSchema = Type.Object(
  {
    balance: Type.Integer({
      description: 'The current balance of the account in milliunits format',
    }),
    name: Type.String({ description: 'The name of the account' }),
    type: AccountTypeSchema,
  },
  { ref: 'SaveAccount' },
)

export type SaveAccount = Static<typeof SaveAccountSchema>

export const PostAccountWrapperSchema = Type.Object(
  { account: SaveAccountSchema },
  { ref: 'PostAccountWrapper' },
)

export type PostAccountWrapper = Static<typeof PostAccountWrapperSchema>

export const PostTransactionsWrapperSchema = Type.Object(
  {
    transaction: Type.Optional(SaveTransactionSchema),
    transactions: Type.Optional(Type.Array(SaveTransactionSchema)),
  },
  { ref: 'PostTransactionsWrapper' },
)

export type PostTransactionsWrapper = Static<typeof PostTransactionsWrapperSchema>

export const PutTransactionWrapperSchema = Type.Object(
  { transaction: SaveTransactionSchema },
  { ref: 'PutTransactionWrapper' },
)

export type PutTransactionWrapper = Static<typeof PutTransactionWrapperSchema>

export const SaveCategoryResponseSchema = Type.Object(
  {
    data: Type.Object({
      category: CategorySchema,
      server_knowledge: Type.Integer({ description: 'The knowledge of the server' }),
    }),
  },
  { ref: 'SaveCategoryResponse' },
)

export type SaveCategoryResponse = Static<typeof SaveCategoryResponseSchema>

export const TransactionDetailSchema = Type.Intersect(
  [
    TransactionSummarySchema,
    Type.Object({
      account_name: Type.String(),
      category_name: Type.Optional(Type.String()),
      payee_name: Type.Optional(Type.String()),
      subtransactions: Type.Array(SubTransactionSchema, {
        description: 'If a split transaction, the subtransactions.',
      }),
    }),
  ],
  { ref: 'TransactionDetail' },
)

export type TransactionDetail = Static<typeof TransactionDetailSchema>

export const SaveTransactionsResponseSchema = Type.Object(
  {
    data: Type.Object({
      duplicate_import_ids: Type.Optional(
        Type.Array(Type.String(), {
          description:
            'If multiple transactions were specified, a list of import_ids that were not created because of an existing `import_id` found on the same account',
        }),
      ),
      server_knowledge: Type.Integer({ description: 'The knowledge of the server' }),
      transaction: Type.Optional(TransactionDetailSchema),
      transaction_ids: Type.Array(Type.String(), {
        description: 'The transaction ids that were saved',
      }),
      transactions: Type.Optional(
        Type.Array(TransactionDetailSchema, {
          description: 'If multiple transactions were specified, the transactions that were saved',
        }),
      ),
    }),
  },
  { ref: 'SaveTransactionsResponse' },
)

export type SaveTransactionsResponse = Static<typeof SaveTransactionsResponseSchema>

export const ScheduledTransactionDetailSchema = Type.Intersect(
  [
    ScheduledTransactionSummarySchema,
    Type.Object({
      account_name: Type.String(),
      category_name: Type.Optional(Type.String()),
      payee_name: Type.Optional(Type.String()),
      subtransactions: Type.Array(ScheduledSubTransactionSchema, {
        description: 'If a split scheduled transaction, the subtransactions.',
      }),
    }),
  ],
  { ref: 'ScheduledTransactionDetail' },
)

export type ScheduledTransactionDetail = Static<typeof ScheduledTransactionDetailSchema>

export const ScheduledTransactionResponseSchema = Type.Object(
  { data: Type.Object({ scheduled_transaction: ScheduledTransactionDetailSchema }) },
  { ref: 'ScheduledTransactionResponse' },
)

export type ScheduledTransactionResponse = Static<typeof ScheduledTransactionResponseSchema>

export const ScheduledTransactionsResponseSchema = Type.Object(
  {
    data: Type.Object({
      scheduled_transactions: Type.Array(ScheduledTransactionDetailSchema),
      server_knowledge: Type.Integer({ description: 'The knowledge of the server' }),
    }),
  },
  { ref: 'ScheduledTransactionsResponse' },
)

export type ScheduledTransactionsResponse = Static<typeof ScheduledTransactionsResponseSchema>

export const TransactionResponseSchema = Type.Object(
  { data: Type.Object({ transaction: TransactionDetailSchema }) },
  { ref: 'TransactionResponse' },
)

export type TransactionResponse = Static<typeof TransactionResponseSchema>

export const TransactionsImportResponseSchema = Type.Object(
  {
    data: Type.Object({
      transaction_ids: Type.Array(Type.String(), {
        description: 'The list of transaction ids that were imported.',
      }),
    }),
  },
  { ref: 'TransactionsImportResponse' },
)

export type TransactionsImportResponse = Static<typeof TransactionsImportResponseSchema>

export const TransactionsResponseSchema = Type.Object(
  {
    data: Type.Object({
      server_knowledge: Type.Integer({ description: 'The knowledge of the server' }),
      transactions: Type.Array(TransactionDetailSchema),
    }),
  },
  { ref: 'TransactionsResponse' },
)

export type TransactionsResponse = Static<typeof TransactionsResponseSchema>

export const UserSchema = Type.Object({ id: Type.String({ format: 'uuid' }) }, { ref: 'User' })

export type User = Static<typeof UserSchema>

export const UserResponseSchema = Type.Object(
  { data: Type.Object({ user: UserSchema }) },
  { ref: 'UserResponse' },
)

export type UserResponse = Static<typeof UserResponseSchema>

export const BearerSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }
