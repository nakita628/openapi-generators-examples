import { Effect, Schema, SchemaTransformation } from 'effect'

export const LoanAccountPeriodicValueSchema = Schema.Record(
  Schema.String,
  Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
).annotate({ identifier: 'LoanAccountPeriodicValue' })

export type LoanAccountPeriodicValue = Schema.Schema.Type<typeof LoanAccountPeriodicValueSchema>

export const AccountTypeSchema = Schema.Literals([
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
  .annotate({ description: 'The type of account' })
  .annotate({ identifier: 'AccountType' })

export type AccountType = Schema.Schema.Type<typeof AccountTypeSchema>

export const AccountSchema = Schema.Struct({
  balance: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The current balance of the account in milliunits format' }),
  cleared_balance: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The current cleared balance of the account in milliunits format' }),
  closed: Schema.Boolean.annotate({ description: 'Whether this account is closed or not' }),
  debt_escrow_amounts: Schema.optionalKey(LoanAccountPeriodicValueSchema),
  debt_interest_rates: Schema.optionalKey(LoanAccountPeriodicValueSchema),
  debt_minimum_payments: Schema.optionalKey(LoanAccountPeriodicValueSchema),
  debt_original_balance: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The original debt/loan account balance, specified in milliunits format.',
      }),
  ),
  deleted: Schema.Boolean.annotate({
    description:
      'Whether or not the account has been deleted.  Deleted accounts will only be included in delta requests.',
  }),
  direct_import_in_error: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If an account linked to a financial institution (direct_import_linked=true) and the linked connection is not in a healthy state, this will be true.',
    }),
  ),
  direct_import_linked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether or not the account is linked to a financial institution for automatic transaction import.',
    }),
  ),
  id: Schema.String.check(Schema.isUUID()),
  last_reconciled_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'A date/time specifying when the account was last reconciled.' }),
  ),
  name: Schema.String,
  note: Schema.optionalKey(Schema.String),
  on_budget: Schema.Boolean.annotate({ description: 'Whether this account is on budget or not' }),
  transfer_payee_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The payee id which should be used when transferring to this account',
  }),
  type: AccountTypeSchema,
  uncleared_balance: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The current uncleared balance of the account in milliunits format' }),
}).annotate({ identifier: 'Account' })

export type Account = Schema.Schema.Type<typeof AccountSchema>

export const AccountResponseSchema = Schema.Struct({
  data: Schema.Struct({ account: AccountSchema }),
}).annotate({ identifier: 'AccountResponse' })

export type AccountResponse = Schema.Schema.Type<typeof AccountResponseSchema>

export const AccountsResponseSchema = Schema.Struct({
  data: Schema.Struct({
    accounts: Schema.Array(AccountSchema),
    server_knowledge: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The knowledge of the server' }),
  }),
}).annotate({ identifier: 'AccountsResponse' })

export type AccountsResponse = Schema.Schema.Type<typeof AccountsResponseSchema>

export const CurrencyFormatSchema = Schema.Struct({
  currency_symbol: Schema.String,
  decimal_digits: Schema.Number.check(Schema.isInt32()),
  decimal_separator: Schema.String,
  display_symbol: Schema.Boolean,
  example_format: Schema.String,
  group_separator: Schema.String,
  iso_code: Schema.String,
  symbol_first: Schema.Boolean,
})
  .annotate({
    description:
      'The currency format setting for the budget.  In some cases the format will not be available and will be specified as null.',
  })
  .annotate({ identifier: 'CurrencyFormat' })

export type CurrencyFormat = Schema.Schema.Type<typeof CurrencyFormatSchema>

export const DateFormatSchema = Schema.Struct({ format: Schema.String })
  .annotate({
    description:
      'The date format setting for the budget.  In some cases the format will not be available and will be specified as null.',
  })
  .annotate({ identifier: 'DateFormat' })

export type DateFormat = Schema.Schema.Type<typeof DateFormatSchema>

export const BudgetSummarySchema = Schema.Struct({
  accounts: Schema.optionalKey(
    Schema.Array(AccountSchema).annotate({
      description:
        'The budget accounts (only included if `include_accounts=true` specified as query parameter)',
    }),
  ),
  currency_format: Schema.optionalKey(CurrencyFormatSchema),
  date_format: Schema.optionalKey(DateFormatSchema),
  first_month: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'The earliest budget month' }),
  ),
  id: Schema.String.check(Schema.isUUID()),
  last_modified_on: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The last time any changes were made to the budget from either a web or mobile client',
    }),
  ),
  last_month: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'The latest budget month' }),
  ),
  name: Schema.String,
}).annotate({ identifier: 'BudgetSummary' })

export type BudgetSummary = Schema.Schema.Type<typeof BudgetSummarySchema>

export const CategorySchema = Schema.Struct({
  activity: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Activity amount in milliunits format' }),
  balance: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Balance in milliunits format' }),
  budgeted: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Budgeted amount in milliunits format' }),
  category_group_id: Schema.String.check(Schema.isUUID()),
  deleted: Schema.Boolean.annotate({
    description:
      'Whether or not the category has been deleted.  Deleted categories will only be included in delta requests.',
  }),
  goal_cadence: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The goal cadence' }),
  ),
  goal_cadence_frequency: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The goal cadence frequency' }),
  ),
  goal_creation_month: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'The month a goal was created' }),
  ),
  goal_day: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The day of the goal' }),
  ),
  goal_months_to_budget: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of months, including the current month, left in the current goal period.',
    }),
  ),
  goal_overall_funded: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The total amount funded towards the goal within the current goal period.',
      }),
  ),
  goal_overall_left: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The amount of funding still needed to complete the goal within the current goal period.',
      }),
  ),
  goal_percentage_complete: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The percentage completion of the goal',
    }),
  ),
  goal_target: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The goal target amount in milliunits' }),
  ),
  goal_target_month: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'The original target month for the goal to be completed.  Only some goal types specify this date.',
    }),
  ),
  goal_type: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['TB', 'TBD', 'MF', 'NEED', 'DEBT'])).annotate({
      description:
        "The type of goal, if the category has a goal (TB='Target Category Balance', TBD='Target Category Balance by Date', MF='Monthly Funding', NEED='Plan Your Spending')",
    }),
  ),
  goal_under_funded: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          "The amount of funding still needed in the current month to stay on track towards completing the goal within the current goal period.  This amount will generally correspond to the 'Underfunded' amount in the web and mobile clients except when viewing a category with a Needed for Spending Goal in a future month.  The web and mobile clients will ignore any funding from a prior goal period when viewing category with a Needed for Spending Goal in a future month.",
      }),
  ),
  hidden: Schema.Boolean.annotate({ description: 'Whether or not the category is hidden' }),
  id: Schema.String.check(Schema.isUUID()),
  name: Schema.String,
  note: Schema.optionalKey(Schema.String),
  original_category_group_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'If category is hidden this is the id of the category group it originally belonged to before it was hidden.',
    }),
  ),
}).annotate({ identifier: 'Category' })

export type Category = Schema.Schema.Type<typeof CategorySchema>

export const CategoryGroupSchema = Schema.Struct({
  deleted: Schema.Boolean.annotate({
    description:
      'Whether or not the category group has been deleted.  Deleted category groups will only be included in delta requests.',
  }),
  hidden: Schema.Boolean.annotate({ description: 'Whether or not the category group is hidden' }),
  id: Schema.String.check(Schema.isUUID()),
  name: Schema.String,
}).annotate({ identifier: 'CategoryGroup' })

export type CategoryGroup = Schema.Schema.Type<typeof CategoryGroupSchema>

export const MonthSummarySchema = Schema.Struct({
  activity: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        "The total amount of transactions in the month, excluding those categorized to 'Inflow: Ready to Assign'",
    }),
  age_of_money: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The Age of Money as of the month',
    }),
  ),
  budgeted: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The total amount budgeted in the month' }),
  deleted: Schema.Boolean.annotate({
    description:
      'Whether or not the month has been deleted.  Deleted months will only be included in delta requests.',
  }),
  income: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        "The total amount of transactions categorized to 'Inflow: Ready to Assign' in the month",
    }),
  month: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  note: Schema.optionalKey(Schema.String),
  to_be_budgeted: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: "The available amount for 'Ready to Assign'" }),
}).annotate({ identifier: 'MonthSummary' })

export type MonthSummary = Schema.Schema.Type<typeof MonthSummarySchema>

export const MonthDetailSchema = (() => {
  const M0 = MonthSummarySchema
  const M1 = Schema.Struct({
    categories: Schema.Array(CategorySchema).annotate({
      description:
        'The budget month categories.  Amounts (budgeted, activity, balance, etc.) are specific to the {month} parameter specified.',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'MonthDetail' })

export type MonthDetail = Schema.Schema.Type<typeof MonthDetailSchema>

export const PayeeLocationSchema = Schema.Struct({
  deleted: Schema.Boolean.annotate({
    description:
      'Whether or not the payee location has been deleted.  Deleted payee locations will only be included in delta requests.',
  }),
  id: Schema.String.check(Schema.isUUID()),
  latitude: Schema.String,
  longitude: Schema.String,
  payee_id: Schema.String.check(Schema.isUUID()),
}).annotate({ identifier: 'PayeeLocation' })

export type PayeeLocation = Schema.Schema.Type<typeof PayeeLocationSchema>

export const PayeeSchema = Schema.Struct({
  deleted: Schema.Boolean.annotate({
    description:
      'Whether or not the payee has been deleted.  Deleted payees will only be included in delta requests.',
  }),
  id: Schema.String.check(Schema.isUUID()),
  name: Schema.String,
  transfer_account_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If a transfer payee, the `account_id` to which this payee transfers to',
    }),
  ),
}).annotate({ identifier: 'Payee' })

export type Payee = Schema.Schema.Type<typeof PayeeSchema>

export const ScheduledSubTransactionSchema = Schema.Struct({
  amount: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The scheduled subtransaction amount in milliunits format' }),
  category_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  deleted: Schema.Boolean.annotate({
    description:
      'Whether or not the scheduled subtransaction has been deleted.  Deleted scheduled subtransactions will only be included in delta requests.',
  }),
  id: Schema.String.check(Schema.isUUID()),
  memo: Schema.optionalKey(Schema.String),
  payee_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  scheduled_transaction_id: Schema.String.check(Schema.isUUID()),
  transfer_account_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'If a transfer, the account_id which the scheduled subtransaction transfers to',
    }),
  ),
}).annotate({ identifier: 'ScheduledSubTransaction' })

export type ScheduledSubTransaction = Schema.Schema.Type<typeof ScheduledSubTransactionSchema>

export const ScheduledTransactionSummarySchema = Schema.Struct({
  account_id: Schema.String.check(Schema.isUUID()),
  amount: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The scheduled transaction amount in milliunits format' }),
  category_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  date_first: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'The first date for which the Scheduled Transaction was scheduled.' }),
  date_next: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'The next date for which the Scheduled Transaction is scheduled.' }),
  deleted: Schema.Boolean.annotate({
    description:
      'Whether or not the scheduled transaction has been deleted.  Deleted scheduled transactions will only be included in delta requests.',
  }),
  flag_color: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['red', 'orange', 'yellow', 'green', 'blue', 'purple'])).annotate(
      { description: 'The scheduled transaction flag' },
    ),
  ),
  frequency: Schema.Literals([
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
  id: Schema.String.check(Schema.isUUID()),
  memo: Schema.optionalKey(Schema.String),
  payee_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  transfer_account_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'If a transfer, the account_id which the scheduled transaction transfers to',
    }),
  ),
}).annotate({ identifier: 'ScheduledTransactionSummary' })

export type ScheduledTransactionSummary = Schema.Schema.Type<
  typeof ScheduledTransactionSummarySchema
>

export const SubTransactionSchema = Schema.Struct({
  amount: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The subtransaction amount in milliunits format' }),
  category_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  category_name: Schema.optionalKey(Schema.String),
  deleted: Schema.Boolean.annotate({
    description:
      'Whether or not the subtransaction has been deleted.  Deleted subtransactions will only be included in delta requests.',
  }),
  id: Schema.String,
  memo: Schema.optionalKey(Schema.String),
  payee_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  payee_name: Schema.optionalKey(Schema.String),
  transaction_id: Schema.String,
  transfer_account_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'If a transfer, the account_id which the subtransaction transfers to',
    }),
  ),
  transfer_transaction_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If a transfer, the id of transaction on the other side of the transfer',
    }),
  ),
}).annotate({ identifier: 'SubTransaction' })

export type SubTransaction = Schema.Schema.Type<typeof SubTransactionSchema>

export const TransactionSummarySchema = Schema.Struct({
  account_id: Schema.String.check(Schema.isUUID()),
  amount: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The transaction amount in milliunits format' }),
  approved: Schema.Boolean.annotate({ description: 'Whether or not the transaction is approved' }),
  category_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  cleared: Schema.Literals(['cleared', 'uncleared', 'reconciled']).annotate({
    description: 'The cleared status of the transaction',
  }),
  date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'The transaction date in ISO format (e.g. 2016-12-01)' }),
  debt_transaction_type: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
        'payment',
        'refund',
        'fee',
        'interest',
        'escrow',
        'balancedAdjustment',
        'credit',
        'charge',
      ]),
    ).annotate({
      description: 'If the transaction is a debt/loan account transaction, the type of transaction',
    }),
  ),
  deleted: Schema.Boolean.annotate({
    description:
      'Whether or not the transaction has been deleted.  Deleted transactions will only be included in delta requests.',
  }),
  flag_color: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['red', 'orange', 'yellow', 'green', 'blue', 'purple'])).annotate(
      { description: 'The transaction flag' },
    ),
  ),
  id: Schema.String,
  import_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "If the transaction was imported, this field is a unique (by account) import identifier.  If this transaction was imported through File Based Import or Direct Import and not through the API, the import_id will have the format: 'YNAB:[milliunit_amount]:[iso_date]:[occurrence]'.  For example, a transaction dated 2015-12-30 in the amount of -$294.23 USD would have an import_id of 'YNAB:-294230:2015-12-30:1'.  If a second transaction on the same account was imported and had the same date and same amount, its import_id would be 'YNAB:-294230:2015-12-30:2'.",
    }),
  ),
  import_payee_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({
      description:
        'If the transaction was imported, the payee name that was used when importing and before applying any payee rename rules',
    }),
  ),
  import_payee_name_original: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({
      description:
        'If the transaction was imported, the original payee name as it appeared on the statement',
    }),
  ),
  matched_transaction_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If transaction is matched, the id of the matched transaction',
    }),
  ),
  memo: Schema.optionalKey(Schema.String),
  payee_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  transfer_account_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'If a transfer transaction, the account to which it transfers',
    }),
  ),
  transfer_transaction_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If a transfer transaction, the id of transaction on the other side of the transfer',
    }),
  ),
}).annotate({ identifier: 'TransactionSummary' })

export type TransactionSummary = Schema.Schema.Type<typeof TransactionSummarySchema>

export const BudgetDetailSchema = (() => {
  const M0 = BudgetSummarySchema
  const M1 = Schema.Struct({
    accounts: Schema.optionalKey(Schema.Array(AccountSchema)),
    categories: Schema.optionalKey(Schema.Array(CategorySchema)),
    category_groups: Schema.optionalKey(Schema.Array(CategoryGroupSchema)),
    months: Schema.optionalKey(Schema.Array(MonthDetailSchema)),
    payee_locations: Schema.optionalKey(Schema.Array(PayeeLocationSchema)),
    payees: Schema.optionalKey(Schema.Array(PayeeSchema)),
    scheduled_subtransactions: Schema.optionalKey(Schema.Array(ScheduledSubTransactionSchema)),
    scheduled_transactions: Schema.optionalKey(Schema.Array(ScheduledTransactionSummarySchema)),
    subtransactions: Schema.optionalKey(Schema.Array(SubTransactionSchema)),
    transactions: Schema.optionalKey(Schema.Array(TransactionSummarySchema)),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'BudgetDetail' })

export type BudgetDetail = Schema.Schema.Type<typeof BudgetDetailSchema>

export const BudgetDetailResponseSchema = Schema.Struct({
  data: Schema.Struct({
    budget: BudgetDetailSchema,
    server_knowledge: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The knowledge of the server' }),
  }),
}).annotate({ identifier: 'BudgetDetailResponse' })

export type BudgetDetailResponse = Schema.Schema.Type<typeof BudgetDetailResponseSchema>

export const BudgetSettingsSchema = Schema.Struct({
  currency_format: CurrencyFormatSchema,
  date_format: DateFormatSchema,
}).annotate({ identifier: 'BudgetSettings' })

export type BudgetSettings = Schema.Schema.Type<typeof BudgetSettingsSchema>

export const BudgetSettingsResponseSchema = Schema.Struct({
  data: Schema.Struct({ settings: BudgetSettingsSchema }),
}).annotate({ identifier: 'BudgetSettingsResponse' })

export type BudgetSettingsResponse = Schema.Schema.Type<typeof BudgetSettingsResponseSchema>

export const BudgetSummaryResponseSchema = Schema.Struct({
  data: Schema.Struct({
    budgets: Schema.Array(BudgetSummarySchema),
    default_budget: Schema.optionalKey(BudgetSummarySchema),
  }),
}).annotate({ identifier: 'BudgetSummaryResponse' })

export type BudgetSummaryResponse = Schema.Schema.Type<typeof BudgetSummaryResponseSchema>

export const BulkResponseSchema = Schema.Struct({
  data: Schema.Struct({
    bulk: Schema.Struct({
      duplicate_import_ids: Schema.Array(Schema.String).annotate({
        description:
          'If any Transactions were not created because they had an `import_id` matching a transaction already on the same account, the specified import_id(s) will be included in this list.',
      }),
      transaction_ids: Schema.Array(Schema.String).annotate({
        description: 'The list of Transaction ids that were created.',
      }),
    }),
  }),
}).annotate({ identifier: 'BulkResponse' })

export type BulkResponse = Schema.Schema.Type<typeof BulkResponseSchema>

export const SaveSubTransactionSchema = Schema.Struct({
  amount: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The subtransaction amount in milliunits format.' }),
  category_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The category for the subtransaction.  Credit Card Payment categories are not permitted and will be ignored if supplied.',
    }),
  ),
  memo: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  payee_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The payee for the subtransaction.',
    }),
  ),
  payee_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({
      description:
        'The payee name.  If a `payee_name` value is provided and `payee_id` has a null value, the `payee_name` value will be used to resolve the payee by either (1) a matching payee rename rule (only if import_id is also specified on parent transaction) or (2) a payee with the same name or (3) creation of a new payee.',
    }),
  ),
}).annotate({ identifier: 'SaveSubTransaction' })

export type SaveSubTransaction = Schema.Schema.Type<typeof SaveSubTransactionSchema>

export const SaveTransactionWithOptionalFieldsSchema = Schema.Struct({
  account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  amount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The transaction amount in milliunits format.  Split transaction amounts cannot be changed and if a different amount is supplied it will be ignored.',
      }),
  ),
  approved: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether or not the transaction is approved.  If not supplied, transaction will be unapproved by default.',
    }),
  ),
  category_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The category for the transaction.  To configure a split transaction, you can specify null for `category_id` and provide a `subtransactions` array as part of the transaction object.  If an existing transaction is a split, the `category_id` cannot be changed.  Credit Card Payment categories are not permitted and will be ignored if supplied.',
    }),
  ),
  cleared: Schema.optionalKey(
    Schema.Literals(['cleared', 'uncleared', 'reconciled']).annotate({
      description: 'The cleared status of the transaction',
    }),
  ),
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'The transaction date in ISO format (e.g. 2016-12-01).  Future dates (scheduled transactions) are not permitted.  Split transaction dates cannot be changed and if a different date is supplied it will be ignored.',
    }),
  ),
  flag_color: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['red', 'orange', 'yellow', 'green', 'blue', 'purple'])).annotate(
      { description: 'The transaction flag' },
    ),
  ),
  import_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 36, {
        expected: 'a string of at most 36 characters',
      }),
    ).annotate({
      description:
        'If specified, the new transaction will be assigned this `import_id` and considered "imported".  We will also attempt to match this imported transaction to an existing "user-entered" transation on the same account, with the same amount, and with a date +/-10 days from the imported transaction date.<br><br>Transactions imported through File Based Import or Direct Import (not through the API) are assigned an import_id in the format: \'YNAB:[milliunit_amount]:[iso_date]:[occurrence]\'. For example, a transaction dated 2015-12-30 in the amount of -$294.23 USD would have an import_id of \'YNAB:-294230:2015-12-30:1\'.  If a second transaction on the same account was imported and had the same date and same amount, its import_id would be \'YNAB:-294230:2015-12-30:2\'.  Using a consistent format will prevent duplicates through Direct Import and File Based Import.<br><br>If import_id is omitted or specified as null, the transaction will be treated as a "user-entered" transaction. As such, it will be eligible to be matched against transactions later being imported (via DI, FBI, or API).',
    }),
  ),
  memo: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  payee_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The payee for the transaction.  To create a transfer between two accounts, use the account transfer payee pointing to the target account.  Account transfer payees are specified as `tranfer_payee_id` on the account resource.',
    }),
  ),
  payee_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({
      description:
        'The payee name.  If a `payee_name` value is provided and `payee_id` has a null value, the `payee_name` value will be used to resolve the payee by either (1) a matching payee rename rule (only if `import_id` is also specified) or (2) a payee with the same name or (3) creation of a new payee.',
    }),
  ),
  subtransactions: Schema.optionalKey(
    Schema.Array(SaveSubTransactionSchema).annotate({
      description:
        'An array of subtransactions to configure a transaction as a split.  Updating `subtransactions` on an existing split transaction is not supported.',
    }),
  ),
}).annotate({ identifier: 'SaveTransactionWithOptionalFields' })

export type SaveTransactionWithOptionalFields = Schema.Schema.Type<
  typeof SaveTransactionWithOptionalFieldsSchema
>

export const SaveTransactionSchema = (() => {
  const M0 = Schema.Unknown
  const M1 = SaveTransactionWithOptionalFieldsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'SaveTransaction' })

export type SaveTransaction = Schema.Schema.Type<typeof SaveTransactionSchema>

export const BulkTransactionsSchema = Schema.Struct({
  transactions: Schema.Array(SaveTransactionSchema),
}).annotate({ identifier: 'BulkTransactions' })

export type BulkTransactions = Schema.Schema.Type<typeof BulkTransactionsSchema>

export const CategoryGroupWithCategoriesSchema = (() => {
  const M0 = CategoryGroupSchema
  const M1 = Schema.Struct({
    categories: Schema.Array(CategorySchema).annotate({
      description:
        'Category group categories.  Amounts (budgeted, activity, balance, etc.) are specific to the current budget month (UTC).',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'CategoryGroupWithCategories' })

export type CategoryGroupWithCategories = Schema.Schema.Type<
  typeof CategoryGroupWithCategoriesSchema
>

export const CategoriesResponseSchema = Schema.Struct({
  data: Schema.Struct({
    category_groups: Schema.Array(CategoryGroupWithCategoriesSchema),
    server_knowledge: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The knowledge of the server' }),
  }),
}).annotate({ identifier: 'CategoriesResponse' })

export type CategoriesResponse = Schema.Schema.Type<typeof CategoriesResponseSchema>

export const CategoryResponseSchema = Schema.Struct({
  data: Schema.Struct({ category: CategorySchema }),
}).annotate({ identifier: 'CategoryResponse' })

export type CategoryResponse = Schema.Schema.Type<typeof CategoryResponseSchema>

export const ErrorDetailSchema = Schema.Struct({
  detail: Schema.String,
  id: Schema.String,
  name: Schema.String,
}).annotate({ identifier: 'ErrorDetail' })

export type ErrorDetail = Schema.Schema.Type<typeof ErrorDetailSchema>

export const ErrorResponseSchema = Schema.Struct({ error: ErrorDetailSchema }).annotate({
  identifier: 'ErrorResponse',
})

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const HybridTransactionSchema = (() => {
  const M0 = TransactionSummarySchema
  const M1 = Schema.Struct({
    account_name: Schema.String,
    category_name: Schema.optionalKey(Schema.String),
    parent_transaction_id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'For subtransaction types, this is the id of the parent transaction.  For transaction types, this id will be always be null.',
      }),
    ),
    payee_name: Schema.optionalKey(Schema.String),
    type: Schema.Literals(['transaction', 'subtransaction']).annotate({
      description:
        'Whether the hybrid transaction represents a regular transaction or a subtransaction',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'HybridTransaction' })

export type HybridTransaction = Schema.Schema.Type<typeof HybridTransactionSchema>

export const HybridTransactionsResponseSchema = Schema.Struct({
  data: Schema.Struct({
    server_knowledge: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The knowledge of the server' }),
    ),
    transactions: Schema.Array(HybridTransactionSchema),
  }),
}).annotate({ identifier: 'HybridTransactionsResponse' })

export type HybridTransactionsResponse = Schema.Schema.Type<typeof HybridTransactionsResponseSchema>

export const MonthDetailResponseSchema = Schema.Struct({
  data: Schema.Struct({ month: MonthDetailSchema }),
}).annotate({ identifier: 'MonthDetailResponse' })

export type MonthDetailResponse = Schema.Schema.Type<typeof MonthDetailResponseSchema>

export const MonthSummariesResponseSchema = Schema.Struct({
  data: Schema.Struct({
    months: Schema.Array(MonthSummarySchema),
    server_knowledge: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The knowledge of the server' }),
  }),
}).annotate({ identifier: 'MonthSummariesResponse' })

export type MonthSummariesResponse = Schema.Schema.Type<typeof MonthSummariesResponseSchema>

export const SaveMonthCategorySchema = Schema.Struct({
  budgeted: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Budgeted amount in milliunits format' }),
}).annotate({ identifier: 'SaveMonthCategory' })

export type SaveMonthCategory = Schema.Schema.Type<typeof SaveMonthCategorySchema>

export const PatchMonthCategoryWrapperSchema = Schema.Struct({
  category: SaveMonthCategorySchema,
}).annotate({ identifier: 'PatchMonthCategoryWrapper' })

export type PatchMonthCategoryWrapper = Schema.Schema.Type<typeof PatchMonthCategoryWrapperSchema>

export const SaveTransactionWithIdSchema = (() => {
  const M0 = Schema.Struct({ id: Schema.optionalKey(Schema.String) })
  const M1 = SaveTransactionWithOptionalFieldsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'SaveTransactionWithId' })

export type SaveTransactionWithId = Schema.Schema.Type<typeof SaveTransactionWithIdSchema>

export const PatchTransactionsWrapperSchema = Schema.Struct({
  transactions: Schema.Array(SaveTransactionWithIdSchema),
}).annotate({ identifier: 'PatchTransactionsWrapper' })

export type PatchTransactionsWrapper = Schema.Schema.Type<typeof PatchTransactionsWrapperSchema>

export const PayeeLocationResponseSchema = Schema.Struct({
  data: Schema.Struct({ payee_location: PayeeLocationSchema }),
}).annotate({ identifier: 'PayeeLocationResponse' })

export type PayeeLocationResponse = Schema.Schema.Type<typeof PayeeLocationResponseSchema>

export const PayeeLocationsResponseSchema = Schema.Struct({
  data: Schema.Struct({ payee_locations: Schema.Array(PayeeLocationSchema) }),
}).annotate({ identifier: 'PayeeLocationsResponse' })

export type PayeeLocationsResponse = Schema.Schema.Type<typeof PayeeLocationsResponseSchema>

export const PayeeResponseSchema = Schema.Struct({
  data: Schema.Struct({ payee: PayeeSchema }),
}).annotate({ identifier: 'PayeeResponse' })

export type PayeeResponse = Schema.Schema.Type<typeof PayeeResponseSchema>

export const PayeesResponseSchema = Schema.Struct({
  data: Schema.Struct({
    payees: Schema.Array(PayeeSchema),
    server_knowledge: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The knowledge of the server' }),
  }),
}).annotate({ identifier: 'PayeesResponse' })

export type PayeesResponse = Schema.Schema.Type<typeof PayeesResponseSchema>

export const SaveAccountSchema = Schema.Struct({
  balance: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The current balance of the account in milliunits format' }),
  name: Schema.String.annotate({ description: 'The name of the account' }),
  type: AccountTypeSchema,
}).annotate({ identifier: 'SaveAccount' })

export type SaveAccount = Schema.Schema.Type<typeof SaveAccountSchema>

export const PostAccountWrapperSchema = Schema.Struct({ account: SaveAccountSchema }).annotate({
  identifier: 'PostAccountWrapper',
})

export type PostAccountWrapper = Schema.Schema.Type<typeof PostAccountWrapperSchema>

export const PostTransactionsWrapperSchema = Schema.Struct({
  transaction: Schema.optionalKey(SaveTransactionSchema),
  transactions: Schema.optionalKey(Schema.Array(SaveTransactionSchema)),
}).annotate({ identifier: 'PostTransactionsWrapper' })

export type PostTransactionsWrapper = Schema.Schema.Type<typeof PostTransactionsWrapperSchema>

export const PutTransactionWrapperSchema = Schema.Struct({
  transaction: SaveTransactionSchema,
}).annotate({ identifier: 'PutTransactionWrapper' })

export type PutTransactionWrapper = Schema.Schema.Type<typeof PutTransactionWrapperSchema>

export const SaveCategoryResponseSchema = Schema.Struct({
  data: Schema.Struct({
    category: CategorySchema,
    server_knowledge: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The knowledge of the server' }),
  }),
}).annotate({ identifier: 'SaveCategoryResponse' })

export type SaveCategoryResponse = Schema.Schema.Type<typeof SaveCategoryResponseSchema>

export const TransactionDetailSchema = (() => {
  const M0 = TransactionSummarySchema
  const M1 = Schema.Struct({
    account_name: Schema.String,
    category_name: Schema.optionalKey(Schema.String),
    payee_name: Schema.optionalKey(Schema.String),
    subtransactions: Schema.Array(SubTransactionSchema).annotate({
      description: 'If a split transaction, the subtransactions.',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'TransactionDetail' })

export type TransactionDetail = Schema.Schema.Type<typeof TransactionDetailSchema>

export const SaveTransactionsResponseSchema = Schema.Struct({
  data: Schema.Struct({
    duplicate_import_ids: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'If multiple transactions were specified, a list of import_ids that were not created because of an existing `import_id` found on the same account',
      }),
    ),
    server_knowledge: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The knowledge of the server' }),
    transaction: Schema.optionalKey(TransactionDetailSchema),
    transaction_ids: Schema.Array(Schema.String).annotate({
      description: 'The transaction ids that were saved',
    }),
    transactions: Schema.optionalKey(
      Schema.Array(TransactionDetailSchema).annotate({
        description: 'If multiple transactions were specified, the transactions that were saved',
      }),
    ),
  }),
}).annotate({ identifier: 'SaveTransactionsResponse' })

export type SaveTransactionsResponse = Schema.Schema.Type<typeof SaveTransactionsResponseSchema>

export const ScheduledTransactionDetailSchema = (() => {
  const M0 = ScheduledTransactionSummarySchema
  const M1 = Schema.Struct({
    account_name: Schema.String,
    category_name: Schema.optionalKey(Schema.String),
    payee_name: Schema.optionalKey(Schema.String),
    subtransactions: Schema.Array(ScheduledSubTransactionSchema).annotate({
      description: 'If a split scheduled transaction, the subtransactions.',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'ScheduledTransactionDetail' })

export type ScheduledTransactionDetail = Schema.Schema.Type<typeof ScheduledTransactionDetailSchema>

export const ScheduledTransactionResponseSchema = Schema.Struct({
  data: Schema.Struct({ scheduled_transaction: ScheduledTransactionDetailSchema }),
}).annotate({ identifier: 'ScheduledTransactionResponse' })

export type ScheduledTransactionResponse = Schema.Schema.Type<
  typeof ScheduledTransactionResponseSchema
>

export const ScheduledTransactionsResponseSchema = Schema.Struct({
  data: Schema.Struct({
    scheduled_transactions: Schema.Array(ScheduledTransactionDetailSchema),
    server_knowledge: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The knowledge of the server' }),
  }),
}).annotate({ identifier: 'ScheduledTransactionsResponse' })

export type ScheduledTransactionsResponse = Schema.Schema.Type<
  typeof ScheduledTransactionsResponseSchema
>

export const TransactionResponseSchema = Schema.Struct({
  data: Schema.Struct({ transaction: TransactionDetailSchema }),
}).annotate({ identifier: 'TransactionResponse' })

export type TransactionResponse = Schema.Schema.Type<typeof TransactionResponseSchema>

export const TransactionsImportResponseSchema = Schema.Struct({
  data: Schema.Struct({
    transaction_ids: Schema.Array(Schema.String).annotate({
      description: 'The list of transaction ids that were imported.',
    }),
  }),
}).annotate({ identifier: 'TransactionsImportResponse' })

export type TransactionsImportResponse = Schema.Schema.Type<typeof TransactionsImportResponseSchema>

export const TransactionsResponseSchema = Schema.Struct({
  data: Schema.Struct({
    server_knowledge: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The knowledge of the server' }),
    transactions: Schema.Array(TransactionDetailSchema),
  }),
}).annotate({ identifier: 'TransactionsResponse' })

export type TransactionsResponse = Schema.Schema.Type<typeof TransactionsResponseSchema>

export const UserSchema = Schema.Struct({ id: Schema.String.check(Schema.isUUID()) }).annotate({
  identifier: 'User',
})

export type User = Schema.Schema.Type<typeof UserSchema>

export const UserResponseSchema = Schema.Struct({
  data: Schema.Struct({ user: UserSchema }),
}).annotate({ identifier: 'UserResponse' })

export type UserResponse = Schema.Schema.Type<typeof UserResponseSchema>

export const BearerSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }
