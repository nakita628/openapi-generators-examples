import * as z from 'zod'

export const LoanAccountPeriodicValueSchema = z
  .record(
    z.string(),
    z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
  )
  .meta({ ref: 'LoanAccountPeriodicValue' })

export type LoanAccountPeriodicValue = z.infer<typeof LoanAccountPeriodicValueSchema>

export const AccountTypeSchema = z
  .enum([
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
  ])
  .meta({ description: 'The type of account' })
  .meta({ ref: 'AccountType' })

export type AccountType = z.infer<typeof AccountTypeSchema>

export const AccountSchema = z
  .object({
    balance: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The current balance of the account in milliunits format' }),
    cleared_balance: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The current cleared balance of the account in milliunits format' }),
    closed: z.boolean().meta({ description: 'Whether this account is closed or not' }),
    debt_escrow_amounts: LoanAccountPeriodicValueSchema.exactOptional(),
    debt_interest_rates: LoanAccountPeriodicValueSchema.exactOptional(),
    debt_minimum_payments: LoanAccountPeriodicValueSchema.exactOptional(),
    debt_original_balance: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The original debt/loan account balance, specified in milliunits format.',
      })
      .exactOptional(),
    deleted: z
      .boolean()
      .meta({
        description:
          'Whether or not the account has been deleted.  Deleted accounts will only be included in delta requests.',
      }),
    direct_import_in_error: z
      .boolean()
      .meta({
        description:
          'If an account linked to a financial institution (direct_import_linked=true) and the linked connection is not in a healthy state, this will be true.',
      })
      .exactOptional(),
    direct_import_linked: z
      .boolean()
      .meta({
        description:
          'Whether or not the account is linked to a financial institution for automatic transaction import.',
      })
      .exactOptional(),
    id: z.uuid(),
    last_reconciled_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'A date/time specifying when the account was last reconciled.' })
      .exactOptional(),
    name: z.string(),
    note: z.string().exactOptional(),
    on_budget: z.boolean().meta({ description: 'Whether this account is on budget or not' }),
    transfer_payee_id: z
      .uuid()
      .meta({ description: 'The payee id which should be used when transferring to this account' }),
    type: AccountTypeSchema,
    uncleared_balance: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The current uncleared balance of the account in milliunits format' }),
  })
  .meta({ ref: 'Account' })

export type Account = z.infer<typeof AccountSchema>

export const AccountResponseSchema = z
  .object({ data: z.object({ account: AccountSchema }) })
  .meta({ ref: 'AccountResponse' })

export type AccountResponse = z.infer<typeof AccountResponseSchema>

export const AccountsResponseSchema = z
  .object({
    data: z.object({
      accounts: z.array(AccountSchema),
      server_knowledge: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'The knowledge of the server' }),
    }),
  })
  .meta({ ref: 'AccountsResponse' })

export type AccountsResponse = z.infer<typeof AccountsResponseSchema>

export const CurrencyFormatSchema = z
  .object({
    currency_symbol: z.string(),
    decimal_digits: z.int32(),
    decimal_separator: z.string(),
    display_symbol: z.boolean(),
    example_format: z.string(),
    group_separator: z.string(),
    iso_code: z.string(),
    symbol_first: z.boolean(),
  })
  .meta({
    description:
      'The currency format setting for the budget.  In some cases the format will not be available and will be specified as null.',
  })
  .meta({ ref: 'CurrencyFormat' })

export type CurrencyFormat = z.infer<typeof CurrencyFormatSchema>

export const DateFormatSchema = z
  .object({ format: z.string() })
  .meta({
    description:
      'The date format setting for the budget.  In some cases the format will not be available and will be specified as null.',
  })
  .meta({ ref: 'DateFormat' })

export type DateFormat = z.infer<typeof DateFormatSchema>

export const BudgetSummarySchema = z
  .object({
    accounts: z
      .array(AccountSchema)
      .meta({
        description:
          'The budget accounts (only included if `include_accounts=true` specified as query parameter)',
      })
      .exactOptional(),
    currency_format: CurrencyFormatSchema.exactOptional(),
    date_format: DateFormatSchema.exactOptional(),
    first_month: z.iso.date().meta({ description: 'The earliest budget month' }).exactOptional(),
    id: z.uuid(),
    last_modified_on: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The last time any changes were made to the budget from either a web or mobile client',
      })
      .exactOptional(),
    last_month: z.iso.date().meta({ description: 'The latest budget month' }).exactOptional(),
    name: z.string(),
  })
  .meta({ ref: 'BudgetSummary' })

export type BudgetSummary = z.infer<typeof BudgetSummarySchema>

export const CategorySchema = z
  .object({
    activity: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Activity amount in milliunits format' }),
    balance: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Balance in milliunits format' }),
    budgeted: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Budgeted amount in milliunits format' }),
    category_group_id: z.uuid(),
    deleted: z
      .boolean()
      .meta({
        description:
          'Whether or not the category has been deleted.  Deleted categories will only be included in delta requests.',
      }),
    goal_cadence: z.int32().meta({ description: 'The goal cadence' }).exactOptional(),
    goal_cadence_frequency: z
      .int32()
      .meta({ description: 'The goal cadence frequency' })
      .exactOptional(),
    goal_creation_month: z.iso
      .date()
      .meta({ description: 'The month a goal was created' })
      .exactOptional(),
    goal_day: z.int32().meta({ description: 'The day of the goal' }).exactOptional(),
    goal_months_to_budget: z
      .int32()
      .meta({
        description:
          'The number of months, including the current month, left in the current goal period.',
      })
      .exactOptional(),
    goal_overall_funded: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The total amount funded towards the goal within the current goal period.',
      })
      .exactOptional(),
    goal_overall_left: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The amount of funding still needed to complete the goal within the current goal period.',
      })
      .exactOptional(),
    goal_percentage_complete: z
      .int32()
      .meta({ description: 'The percentage completion of the goal' })
      .exactOptional(),
    goal_target: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The goal target amount in milliunits' })
      .exactOptional(),
    goal_target_month: z.iso
      .date()
      .meta({
        description:
          'The original target month for the goal to be completed.  Only some goal types specify this date.',
      })
      .exactOptional(),
    goal_type: z
      .union([
        z.literal('TB'),
        z.literal('TBD'),
        z.literal('MF'),
        z.literal('NEED'),
        z.literal('DEBT'),
        z.literal(null),
      ])
      .meta({
        description:
          "The type of goal, if the category has a goal (TB='Target Category Balance', TBD='Target Category Balance by Date', MF='Monthly Funding', NEED='Plan Your Spending')",
      })
      .exactOptional(),
    goal_under_funded: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          "The amount of funding still needed in the current month to stay on track towards completing the goal within the current goal period.  This amount will generally correspond to the 'Underfunded' amount in the web and mobile clients except when viewing a category with a Needed for Spending Goal in a future month.  The web and mobile clients will ignore any funding from a prior goal period when viewing category with a Needed for Spending Goal in a future month.",
      })
      .exactOptional(),
    hidden: z.boolean().meta({ description: 'Whether or not the category is hidden' }),
    id: z.uuid(),
    name: z.string(),
    note: z.string().exactOptional(),
    original_category_group_id: z
      .uuid()
      .meta({
        description:
          'If category is hidden this is the id of the category group it originally belonged to before it was hidden.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Category' })

export type Category = z.infer<typeof CategorySchema>

export const CategoryGroupSchema = z
  .object({
    deleted: z
      .boolean()
      .meta({
        description:
          'Whether or not the category group has been deleted.  Deleted category groups will only be included in delta requests.',
      }),
    hidden: z.boolean().meta({ description: 'Whether or not the category group is hidden' }),
    id: z.uuid(),
    name: z.string(),
  })
  .meta({ ref: 'CategoryGroup' })

export type CategoryGroup = z.infer<typeof CategoryGroupSchema>

export const MonthSummarySchema = z
  .object({
    activity: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          "The total amount of transactions in the month, excluding those categorized to 'Inflow: Ready to Assign'",
      }),
    age_of_money: z
      .int32()
      .meta({ description: 'The Age of Money as of the month' })
      .exactOptional(),
    budgeted: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The total amount budgeted in the month' }),
    deleted: z
      .boolean()
      .meta({
        description:
          'Whether or not the month has been deleted.  Deleted months will only be included in delta requests.',
      }),
    income: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          "The total amount of transactions categorized to 'Inflow: Ready to Assign' in the month",
      }),
    month: z.iso.date(),
    note: z.string().exactOptional(),
    to_be_budgeted: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: "The available amount for 'Ready to Assign'" }),
  })
  .meta({ ref: 'MonthSummary' })

export type MonthSummary = z.infer<typeof MonthSummarySchema>

export const MonthDetailSchema = z
  .intersection(
    MonthSummarySchema,
    z.object({
      categories: z
        .array(CategorySchema)
        .meta({
          description:
            'The budget month categories.  Amounts (budgeted, activity, balance, etc.) are specific to the {month} parameter specified.',
        }),
    }),
  )
  .meta({ ref: 'MonthDetail' })

export type MonthDetail = z.infer<typeof MonthDetailSchema>

export const PayeeLocationSchema = z
  .object({
    deleted: z
      .boolean()
      .meta({
        description:
          'Whether or not the payee location has been deleted.  Deleted payee locations will only be included in delta requests.',
      }),
    id: z.uuid(),
    latitude: z.string(),
    longitude: z.string(),
    payee_id: z.uuid(),
  })
  .meta({ ref: 'PayeeLocation' })

export type PayeeLocation = z.infer<typeof PayeeLocationSchema>

export const PayeeSchema = z
  .object({
    deleted: z
      .boolean()
      .meta({
        description:
          'Whether or not the payee has been deleted.  Deleted payees will only be included in delta requests.',
      }),
    id: z.uuid(),
    name: z.string(),
    transfer_account_id: z
      .string()
      .meta({
        description: 'If a transfer payee, the `account_id` to which this payee transfers to',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Payee' })

export type Payee = z.infer<typeof PayeeSchema>

export const ScheduledSubTransactionSchema = z
  .object({
    amount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The scheduled subtransaction amount in milliunits format' }),
    category_id: z.uuid().exactOptional(),
    deleted: z
      .boolean()
      .meta({
        description:
          'Whether or not the scheduled subtransaction has been deleted.  Deleted scheduled subtransactions will only be included in delta requests.',
      }),
    id: z.uuid(),
    memo: z.string().exactOptional(),
    payee_id: z.uuid().exactOptional(),
    scheduled_transaction_id: z.uuid(),
    transfer_account_id: z
      .uuid()
      .meta({
        description:
          'If a transfer, the account_id which the scheduled subtransaction transfers to',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ScheduledSubTransaction' })

export type ScheduledSubTransaction = z.infer<typeof ScheduledSubTransactionSchema>

export const ScheduledTransactionSummarySchema = z
  .object({
    account_id: z.uuid(),
    amount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The scheduled transaction amount in milliunits format' }),
    category_id: z.uuid().exactOptional(),
    date_first: z.iso
      .date()
      .meta({ description: 'The first date for which the Scheduled Transaction was scheduled.' }),
    date_next: z.iso
      .date()
      .meta({ description: 'The next date for which the Scheduled Transaction is scheduled.' }),
    deleted: z
      .boolean()
      .meta({
        description:
          'Whether or not the scheduled transaction has been deleted.  Deleted scheduled transactions will only be included in delta requests.',
      }),
    flag_color: z
      .union([
        z.literal('red'),
        z.literal('orange'),
        z.literal('yellow'),
        z.literal('green'),
        z.literal('blue'),
        z.literal('purple'),
        z.literal(null),
      ])
      .meta({ description: 'The scheduled transaction flag' })
      .exactOptional(),
    frequency: z.enum([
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
    ]),
    id: z.uuid(),
    memo: z.string().exactOptional(),
    payee_id: z.uuid().exactOptional(),
    transfer_account_id: z
      .uuid()
      .meta({
        description: 'If a transfer, the account_id which the scheduled transaction transfers to',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ScheduledTransactionSummary' })

export type ScheduledTransactionSummary = z.infer<typeof ScheduledTransactionSummarySchema>

export const SubTransactionSchema = z
  .object({
    amount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The subtransaction amount in milliunits format' }),
    category_id: z.uuid().exactOptional(),
    category_name: z.string().exactOptional(),
    deleted: z
      .boolean()
      .meta({
        description:
          'Whether or not the subtransaction has been deleted.  Deleted subtransactions will only be included in delta requests.',
      }),
    id: z.string(),
    memo: z.string().exactOptional(),
    payee_id: z.uuid().exactOptional(),
    payee_name: z.string().exactOptional(),
    transaction_id: z.string(),
    transfer_account_id: z
      .uuid()
      .meta({ description: 'If a transfer, the account_id which the subtransaction transfers to' })
      .exactOptional(),
    transfer_transaction_id: z
      .string()
      .meta({
        description: 'If a transfer, the id of transaction on the other side of the transfer',
      })
      .exactOptional(),
  })
  .meta({ ref: 'SubTransaction' })

export type SubTransaction = z.infer<typeof SubTransactionSchema>

export const TransactionSummarySchema = z
  .object({
    account_id: z.uuid(),
    amount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The transaction amount in milliunits format' }),
    approved: z.boolean().meta({ description: 'Whether or not the transaction is approved' }),
    category_id: z.uuid().exactOptional(),
    cleared: z
      .enum(['cleared', 'uncleared', 'reconciled'])
      .meta({ description: 'The cleared status of the transaction' }),
    date: z.iso
      .date()
      .meta({ description: 'The transaction date in ISO format (e.g. 2016-12-01)' }),
    debt_transaction_type: z
      .union([
        z.literal('payment'),
        z.literal('refund'),
        z.literal('fee'),
        z.literal('interest'),
        z.literal('escrow'),
        z.literal('balancedAdjustment'),
        z.literal('credit'),
        z.literal('charge'),
        z.literal(null),
      ])
      .meta({
        description:
          'If the transaction is a debt/loan account transaction, the type of transaction',
      })
      .exactOptional(),
    deleted: z
      .boolean()
      .meta({
        description:
          'Whether or not the transaction has been deleted.  Deleted transactions will only be included in delta requests.',
      }),
    flag_color: z
      .union([
        z.literal('red'),
        z.literal('orange'),
        z.literal('yellow'),
        z.literal('green'),
        z.literal('blue'),
        z.literal('purple'),
        z.literal(null),
      ])
      .meta({ description: 'The transaction flag' })
      .exactOptional(),
    id: z.string(),
    import_id: z
      .string()
      .meta({
        description:
          "If the transaction was imported, this field is a unique (by account) import identifier.  If this transaction was imported through File Based Import or Direct Import and not through the API, the import_id will have the format: 'YNAB:[milliunit_amount]:[iso_date]:[occurrence]'.  For example, a transaction dated 2015-12-30 in the amount of -$294.23 USD would have an import_id of 'YNAB:-294230:2015-12-30:1'.  If a second transaction on the same account was imported and had the same date and same amount, its import_id would be 'YNAB:-294230:2015-12-30:2'.",
      })
      .exactOptional(),
    import_payee_name: z
      .string()
      .max(200)
      .meta({
        description:
          'If the transaction was imported, the payee name that was used when importing and before applying any payee rename rules',
      })
      .exactOptional(),
    import_payee_name_original: z
      .string()
      .max(200)
      .meta({
        description:
          'If the transaction was imported, the original payee name as it appeared on the statement',
      })
      .exactOptional(),
    matched_transaction_id: z
      .string()
      .meta({ description: 'If transaction is matched, the id of the matched transaction' })
      .exactOptional(),
    memo: z.string().exactOptional(),
    payee_id: z.uuid().exactOptional(),
    transfer_account_id: z
      .uuid()
      .meta({ description: 'If a transfer transaction, the account to which it transfers' })
      .exactOptional(),
    transfer_transaction_id: z
      .string()
      .meta({
        description:
          'If a transfer transaction, the id of transaction on the other side of the transfer',
      })
      .exactOptional(),
  })
  .meta({ ref: 'TransactionSummary' })

export type TransactionSummary = z.infer<typeof TransactionSummarySchema>

export const BudgetDetailSchema = z
  .intersection(
    BudgetSummarySchema,
    z.object({
      accounts: z.array(AccountSchema).exactOptional(),
      categories: z.array(CategorySchema).exactOptional(),
      category_groups: z.array(CategoryGroupSchema).exactOptional(),
      months: z.array(MonthDetailSchema).exactOptional(),
      payee_locations: z.array(PayeeLocationSchema).exactOptional(),
      payees: z.array(PayeeSchema).exactOptional(),
      scheduled_subtransactions: z.array(ScheduledSubTransactionSchema).exactOptional(),
      scheduled_transactions: z.array(ScheduledTransactionSummarySchema).exactOptional(),
      subtransactions: z.array(SubTransactionSchema).exactOptional(),
      transactions: z.array(TransactionSummarySchema).exactOptional(),
    }),
  )
  .meta({ ref: 'BudgetDetail' })

export type BudgetDetail = z.infer<typeof BudgetDetailSchema>

export const BudgetDetailResponseSchema = z
  .object({
    data: z.object({
      budget: BudgetDetailSchema,
      server_knowledge: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'The knowledge of the server' }),
    }),
  })
  .meta({ ref: 'BudgetDetailResponse' })

export type BudgetDetailResponse = z.infer<typeof BudgetDetailResponseSchema>

export const BudgetSettingsSchema = z
  .object({ currency_format: CurrencyFormatSchema, date_format: DateFormatSchema })
  .meta({ ref: 'BudgetSettings' })

export type BudgetSettings = z.infer<typeof BudgetSettingsSchema>

export const BudgetSettingsResponseSchema = z
  .object({ data: z.object({ settings: BudgetSettingsSchema }) })
  .meta({ ref: 'BudgetSettingsResponse' })

export type BudgetSettingsResponse = z.infer<typeof BudgetSettingsResponseSchema>

export const BudgetSummaryResponseSchema = z
  .object({
    data: z.object({
      budgets: z.array(BudgetSummarySchema),
      default_budget: BudgetSummarySchema.exactOptional(),
    }),
  })
  .meta({ ref: 'BudgetSummaryResponse' })

export type BudgetSummaryResponse = z.infer<typeof BudgetSummaryResponseSchema>

export const BulkResponseSchema = z
  .object({
    data: z.object({
      bulk: z.object({
        duplicate_import_ids: z
          .array(z.string())
          .meta({
            description:
              'If any Transactions were not created because they had an `import_id` matching a transaction already on the same account, the specified import_id(s) will be included in this list.',
          }),
        transaction_ids: z
          .array(z.string())
          .meta({ description: 'The list of Transaction ids that were created.' }),
      }),
    }),
  })
  .meta({ ref: 'BulkResponse' })

export type BulkResponse = z.infer<typeof BulkResponseSchema>

export const SaveSubTransactionSchema = z
  .object({
    amount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The subtransaction amount in milliunits format.' }),
    category_id: z
      .uuid()
      .meta({
        description:
          'The category for the subtransaction.  Credit Card Payment categories are not permitted and will be ignored if supplied.',
      })
      .exactOptional(),
    memo: z.string().max(200).exactOptional(),
    payee_id: z.uuid().meta({ description: 'The payee for the subtransaction.' }).exactOptional(),
    payee_name: z
      .string()
      .max(50)
      .meta({
        description:
          'The payee name.  If a `payee_name` value is provided and `payee_id` has a null value, the `payee_name` value will be used to resolve the payee by either (1) a matching payee rename rule (only if import_id is also specified on parent transaction) or (2) a payee with the same name or (3) creation of a new payee.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'SaveSubTransaction' })

export type SaveSubTransaction = z.infer<typeof SaveSubTransactionSchema>

export const SaveTransactionWithOptionalFieldsSchema = z
  .object({
    account_id: z.uuid().exactOptional(),
    amount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The transaction amount in milliunits format.  Split transaction amounts cannot be changed and if a different amount is supplied it will be ignored.',
      })
      .exactOptional(),
    approved: z
      .boolean()
      .meta({
        description:
          'Whether or not the transaction is approved.  If not supplied, transaction will be unapproved by default.',
      })
      .exactOptional(),
    category_id: z
      .uuid()
      .meta({
        description:
          'The category for the transaction.  To configure a split transaction, you can specify null for `category_id` and provide a `subtransactions` array as part of the transaction object.  If an existing transaction is a split, the `category_id` cannot be changed.  Credit Card Payment categories are not permitted and will be ignored if supplied.',
      })
      .exactOptional(),
    cleared: z
      .enum(['cleared', 'uncleared', 'reconciled'])
      .meta({ description: 'The cleared status of the transaction' })
      .exactOptional(),
    date: z.iso
      .date()
      .meta({
        description:
          'The transaction date in ISO format (e.g. 2016-12-01).  Future dates (scheduled transactions) are not permitted.  Split transaction dates cannot be changed and if a different date is supplied it will be ignored.',
      })
      .exactOptional(),
    flag_color: z
      .union([
        z.literal('red'),
        z.literal('orange'),
        z.literal('yellow'),
        z.literal('green'),
        z.literal('blue'),
        z.literal('purple'),
        z.literal(null),
      ])
      .meta({ description: 'The transaction flag' })
      .exactOptional(),
    import_id: z
      .string()
      .max(36)
      .meta({
        description:
          'If specified, the new transaction will be assigned this `import_id` and considered "imported".  We will also attempt to match this imported transaction to an existing "user-entered" transation on the same account, with the same amount, and with a date +/-10 days from the imported transaction date.<br><br>Transactions imported through File Based Import or Direct Import (not through the API) are assigned an import_id in the format: \'YNAB:[milliunit_amount]:[iso_date]:[occurrence]\'. For example, a transaction dated 2015-12-30 in the amount of -$294.23 USD would have an import_id of \'YNAB:-294230:2015-12-30:1\'.  If a second transaction on the same account was imported and had the same date and same amount, its import_id would be \'YNAB:-294230:2015-12-30:2\'.  Using a consistent format will prevent duplicates through Direct Import and File Based Import.<br><br>If import_id is omitted or specified as null, the transaction will be treated as a "user-entered" transaction. As such, it will be eligible to be matched against transactions later being imported (via DI, FBI, or API).',
      })
      .exactOptional(),
    memo: z.string().max(200).exactOptional(),
    payee_id: z
      .uuid()
      .meta({
        description:
          'The payee for the transaction.  To create a transfer between two accounts, use the account transfer payee pointing to the target account.  Account transfer payees are specified as `tranfer_payee_id` on the account resource.',
      })
      .exactOptional(),
    payee_name: z
      .string()
      .max(50)
      .meta({
        description:
          'The payee name.  If a `payee_name` value is provided and `payee_id` has a null value, the `payee_name` value will be used to resolve the payee by either (1) a matching payee rename rule (only if `import_id` is also specified) or (2) a payee with the same name or (3) creation of a new payee.',
      })
      .exactOptional(),
    subtransactions: z
      .array(SaveSubTransactionSchema)
      .meta({
        description:
          'An array of subtransactions to configure a transaction as a split.  Updating `subtransactions` on an existing split transaction is not supported.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'SaveTransactionWithOptionalFields' })

export type SaveTransactionWithOptionalFields = z.infer<
  typeof SaveTransactionWithOptionalFieldsSchema
>

export const SaveTransactionSchema = z
  .intersection(z.any(), SaveTransactionWithOptionalFieldsSchema)
  .meta({ ref: 'SaveTransaction' })

export type SaveTransaction = z.infer<typeof SaveTransactionSchema>

export const BulkTransactionsSchema = z
  .object({ transactions: z.array(SaveTransactionSchema) })
  .meta({ ref: 'BulkTransactions' })

export type BulkTransactions = z.infer<typeof BulkTransactionsSchema>

export const CategoryGroupWithCategoriesSchema = z
  .intersection(
    CategoryGroupSchema,
    z.object({
      categories: z
        .array(CategorySchema)
        .meta({
          description:
            'Category group categories.  Amounts (budgeted, activity, balance, etc.) are specific to the current budget month (UTC).',
        }),
    }),
  )
  .meta({ ref: 'CategoryGroupWithCategories' })

export type CategoryGroupWithCategories = z.infer<typeof CategoryGroupWithCategoriesSchema>

export const CategoriesResponseSchema = z
  .object({
    data: z.object({
      category_groups: z.array(CategoryGroupWithCategoriesSchema),
      server_knowledge: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'The knowledge of the server' }),
    }),
  })
  .meta({ ref: 'CategoriesResponse' })

export type CategoriesResponse = z.infer<typeof CategoriesResponseSchema>

export const CategoryResponseSchema = z
  .object({ data: z.object({ category: CategorySchema }) })
  .meta({ ref: 'CategoryResponse' })

export type CategoryResponse = z.infer<typeof CategoryResponseSchema>

export const ErrorDetailSchema = z
  .object({ detail: z.string(), id: z.string(), name: z.string() })
  .meta({ ref: 'ErrorDetail' })

export type ErrorDetail = z.infer<typeof ErrorDetailSchema>

export const ErrorResponseSchema = z
  .object({ error: ErrorDetailSchema })
  .meta({ ref: 'ErrorResponse' })

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const HybridTransactionSchema = z
  .intersection(
    TransactionSummarySchema,
    z.object({
      account_name: z.string(),
      category_name: z.string().exactOptional(),
      parent_transaction_id: z
        .string()
        .meta({
          description:
            'For subtransaction types, this is the id of the parent transaction.  For transaction types, this id will be always be null.',
        })
        .exactOptional(),
      payee_name: z.string().exactOptional(),
      type: z
        .enum(['transaction', 'subtransaction'])
        .meta({
          description:
            'Whether the hybrid transaction represents a regular transaction or a subtransaction',
        }),
    }),
  )
  .meta({ ref: 'HybridTransaction' })

export type HybridTransaction = z.infer<typeof HybridTransactionSchema>

export const HybridTransactionsResponseSchema = z
  .object({
    data: z.object({
      server_knowledge: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'The knowledge of the server' })
        .exactOptional(),
      transactions: z.array(HybridTransactionSchema),
    }),
  })
  .meta({ ref: 'HybridTransactionsResponse' })

export type HybridTransactionsResponse = z.infer<typeof HybridTransactionsResponseSchema>

export const MonthDetailResponseSchema = z
  .object({ data: z.object({ month: MonthDetailSchema }) })
  .meta({ ref: 'MonthDetailResponse' })

export type MonthDetailResponse = z.infer<typeof MonthDetailResponseSchema>

export const MonthSummariesResponseSchema = z
  .object({
    data: z.object({
      months: z.array(MonthSummarySchema),
      server_knowledge: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'The knowledge of the server' }),
    }),
  })
  .meta({ ref: 'MonthSummariesResponse' })

export type MonthSummariesResponse = z.infer<typeof MonthSummariesResponseSchema>

export const SaveMonthCategorySchema = z
  .object({
    budgeted: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Budgeted amount in milliunits format' }),
  })
  .meta({ ref: 'SaveMonthCategory' })

export type SaveMonthCategory = z.infer<typeof SaveMonthCategorySchema>

export const PatchMonthCategoryWrapperSchema = z
  .object({ category: SaveMonthCategorySchema })
  .meta({ ref: 'PatchMonthCategoryWrapper' })

export type PatchMonthCategoryWrapper = z.infer<typeof PatchMonthCategoryWrapperSchema>

export const SaveTransactionWithIdSchema = z
  .intersection(
    z.object({ id: z.string().exactOptional() }),
    SaveTransactionWithOptionalFieldsSchema,
  )
  .meta({ ref: 'SaveTransactionWithId' })

export type SaveTransactionWithId = z.infer<typeof SaveTransactionWithIdSchema>

export const PatchTransactionsWrapperSchema = z
  .object({ transactions: z.array(SaveTransactionWithIdSchema) })
  .meta({ ref: 'PatchTransactionsWrapper' })

export type PatchTransactionsWrapper = z.infer<typeof PatchTransactionsWrapperSchema>

export const PayeeLocationResponseSchema = z
  .object({ data: z.object({ payee_location: PayeeLocationSchema }) })
  .meta({ ref: 'PayeeLocationResponse' })

export type PayeeLocationResponse = z.infer<typeof PayeeLocationResponseSchema>

export const PayeeLocationsResponseSchema = z
  .object({ data: z.object({ payee_locations: z.array(PayeeLocationSchema) }) })
  .meta({ ref: 'PayeeLocationsResponse' })

export type PayeeLocationsResponse = z.infer<typeof PayeeLocationsResponseSchema>

export const PayeeResponseSchema = z
  .object({ data: z.object({ payee: PayeeSchema }) })
  .meta({ ref: 'PayeeResponse' })

export type PayeeResponse = z.infer<typeof PayeeResponseSchema>

export const PayeesResponseSchema = z
  .object({
    data: z.object({
      payees: z.array(PayeeSchema),
      server_knowledge: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'The knowledge of the server' }),
    }),
  })
  .meta({ ref: 'PayeesResponse' })

export type PayeesResponse = z.infer<typeof PayeesResponseSchema>

export const SaveAccountSchema = z
  .object({
    balance: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The current balance of the account in milliunits format' }),
    name: z.string().meta({ description: 'The name of the account' }),
    type: AccountTypeSchema,
  })
  .meta({ ref: 'SaveAccount' })

export type SaveAccount = z.infer<typeof SaveAccountSchema>

export const PostAccountWrapperSchema = z
  .object({ account: SaveAccountSchema })
  .meta({ ref: 'PostAccountWrapper' })

export type PostAccountWrapper = z.infer<typeof PostAccountWrapperSchema>

export const PostTransactionsWrapperSchema = z
  .object({
    transaction: SaveTransactionSchema.exactOptional(),
    transactions: z.array(SaveTransactionSchema).exactOptional(),
  })
  .meta({ ref: 'PostTransactionsWrapper' })

export type PostTransactionsWrapper = z.infer<typeof PostTransactionsWrapperSchema>

export const PutTransactionWrapperSchema = z
  .object({ transaction: SaveTransactionSchema })
  .meta({ ref: 'PutTransactionWrapper' })

export type PutTransactionWrapper = z.infer<typeof PutTransactionWrapperSchema>

export const SaveCategoryResponseSchema = z
  .object({
    data: z.object({
      category: CategorySchema,
      server_knowledge: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'The knowledge of the server' }),
    }),
  })
  .meta({ ref: 'SaveCategoryResponse' })

export type SaveCategoryResponse = z.infer<typeof SaveCategoryResponseSchema>

export const TransactionDetailSchema = z
  .intersection(
    TransactionSummarySchema,
    z.object({
      account_name: z.string(),
      category_name: z.string().exactOptional(),
      payee_name: z.string().exactOptional(),
      subtransactions: z
        .array(SubTransactionSchema)
        .meta({ description: 'If a split transaction, the subtransactions.' }),
    }),
  )
  .meta({ ref: 'TransactionDetail' })

export type TransactionDetail = z.infer<typeof TransactionDetailSchema>

export const SaveTransactionsResponseSchema = z
  .object({
    data: z.object({
      duplicate_import_ids: z
        .array(z.string())
        .meta({
          description:
            'If multiple transactions were specified, a list of import_ids that were not created because of an existing `import_id` found on the same account',
        })
        .exactOptional(),
      server_knowledge: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'The knowledge of the server' }),
      transaction: TransactionDetailSchema.exactOptional(),
      transaction_ids: z
        .array(z.string())
        .meta({ description: 'The transaction ids that were saved' }),
      transactions: z
        .array(TransactionDetailSchema)
        .meta({
          description: 'If multiple transactions were specified, the transactions that were saved',
        })
        .exactOptional(),
    }),
  })
  .meta({ ref: 'SaveTransactionsResponse' })

export type SaveTransactionsResponse = z.infer<typeof SaveTransactionsResponseSchema>

export const ScheduledTransactionDetailSchema = z
  .intersection(
    ScheduledTransactionSummarySchema,
    z.object({
      account_name: z.string(),
      category_name: z.string().exactOptional(),
      payee_name: z.string().exactOptional(),
      subtransactions: z
        .array(ScheduledSubTransactionSchema)
        .meta({ description: 'If a split scheduled transaction, the subtransactions.' }),
    }),
  )
  .meta({ ref: 'ScheduledTransactionDetail' })

export type ScheduledTransactionDetail = z.infer<typeof ScheduledTransactionDetailSchema>

export const ScheduledTransactionResponseSchema = z
  .object({ data: z.object({ scheduled_transaction: ScheduledTransactionDetailSchema }) })
  .meta({ ref: 'ScheduledTransactionResponse' })

export type ScheduledTransactionResponse = z.infer<typeof ScheduledTransactionResponseSchema>

export const ScheduledTransactionsResponseSchema = z
  .object({
    data: z.object({
      scheduled_transactions: z.array(ScheduledTransactionDetailSchema),
      server_knowledge: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'The knowledge of the server' }),
    }),
  })
  .meta({ ref: 'ScheduledTransactionsResponse' })

export type ScheduledTransactionsResponse = z.infer<typeof ScheduledTransactionsResponseSchema>

export const TransactionResponseSchema = z
  .object({ data: z.object({ transaction: TransactionDetailSchema }) })
  .meta({ ref: 'TransactionResponse' })

export type TransactionResponse = z.infer<typeof TransactionResponseSchema>

export const TransactionsImportResponseSchema = z
  .object({
    data: z.object({
      transaction_ids: z
        .array(z.string())
        .meta({ description: 'The list of transaction ids that were imported.' }),
    }),
  })
  .meta({ ref: 'TransactionsImportResponse' })

export type TransactionsImportResponse = z.infer<typeof TransactionsImportResponseSchema>

export const TransactionsResponseSchema = z
  .object({
    data: z.object({
      server_knowledge: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'The knowledge of the server' }),
      transactions: z.array(TransactionDetailSchema),
    }),
  })
  .meta({ ref: 'TransactionsResponse' })

export type TransactionsResponse = z.infer<typeof TransactionsResponseSchema>

export const UserSchema = z.object({ id: z.uuid() }).meta({ ref: 'User' })

export type User = z.infer<typeof UserSchema>

export const UserResponseSchema = z
  .object({ data: z.object({ user: UserSchema }) })
  .meta({ ref: 'UserResponse' })

export type UserResponse = z.infer<typeof UserResponseSchema>

export const BearerSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }
