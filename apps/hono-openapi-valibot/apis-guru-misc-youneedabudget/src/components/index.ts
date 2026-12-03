import * as v from 'valibot'

export const LoanAccountPeriodicValueSchema = v.pipe(
  v.record(
    v.string(),
    v.pipe(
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
  v.metadata({ ref: 'LoanAccountPeriodicValue' }),
)

export type LoanAccountPeriodicValue = v.InferOutput<typeof LoanAccountPeriodicValueSchema>

export const AccountTypeSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('The type of account'),
  ),
  v.metadata({ ref: 'AccountType' }),
)

export type AccountType = v.InferOutput<typeof AccountTypeSchema>

export const AccountSchema = v.pipe(
  v.object({
    balance: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The current balance of the account in milliunits format'),
    ),
    cleared_balance: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The current cleared balance of the account in milliunits format'),
    ),
    closed: v.pipe(v.boolean(), v.description('Whether this account is closed or not')),
    debt_escrow_amounts: v.optional(LoanAccountPeriodicValueSchema),
    debt_interest_rates: v.optional(LoanAccountPeriodicValueSchema),
    debt_minimum_payments: v.optional(LoanAccountPeriodicValueSchema),
    debt_original_balance: v.optional(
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
        v.description('The original debt/loan account balance, specified in milliunits format.'),
      ),
    ),
    deleted: v.pipe(
      v.boolean(),
      v.description(
        'Whether or not the account has been deleted.  Deleted accounts will only be included in delta requests.',
      ),
    ),
    direct_import_in_error: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'If an account linked to a financial institution (direct_import_linked=true) and the linked connection is not in a healthy state, this will be true.',
        ),
      ),
    ),
    direct_import_linked: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether or not the account is linked to a financial institution for automatic transaction import.',
        ),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    last_reconciled_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('A date/time specifying when the account was last reconciled.'),
      ),
    ),
    name: v.string(),
    note: v.optional(v.string()),
    on_budget: v.pipe(v.boolean(), v.description('Whether this account is on budget or not')),
    transfer_payee_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The payee id which should be used when transferring to this account'),
    ),
    type: AccountTypeSchema,
    uncleared_balance: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The current uncleared balance of the account in milliunits format'),
    ),
  }),
  v.metadata({ ref: 'Account' }),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const AccountResponseSchema = v.pipe(
  v.object({ data: v.object({ account: AccountSchema }) }),
  v.metadata({ ref: 'AccountResponse' }),
)

export type AccountResponse = v.InferOutput<typeof AccountResponseSchema>

export const AccountsResponseSchema = v.pipe(
  v.object({
    data: v.object({
      accounts: v.array(AccountSchema),
      server_knowledge: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The knowledge of the server'),
      ),
    }),
  }),
  v.metadata({ ref: 'AccountsResponse' }),
)

export type AccountsResponse = v.InferOutput<typeof AccountsResponseSchema>

export const CurrencyFormatSchema = v.pipe(
  v.pipe(
    v.object({
      currency_symbol: v.string(),
      decimal_digits: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      decimal_separator: v.string(),
      display_symbol: v.boolean(),
      example_format: v.string(),
      group_separator: v.string(),
      iso_code: v.string(),
      symbol_first: v.boolean(),
    }),
    v.description(
      'The currency format setting for the budget.  In some cases the format will not be available and will be specified as null.',
    ),
  ),
  v.metadata({ ref: 'CurrencyFormat' }),
)

export type CurrencyFormat = v.InferOutput<typeof CurrencyFormatSchema>

export const DateFormatSchema = v.pipe(
  v.pipe(
    v.object({ format: v.string() }),
    v.description(
      'The date format setting for the budget.  In some cases the format will not be available and will be specified as null.',
    ),
  ),
  v.metadata({ ref: 'DateFormat' }),
)

export type DateFormat = v.InferOutput<typeof DateFormatSchema>

export const BudgetSummarySchema = v.pipe(
  v.object({
    accounts: v.optional(
      v.pipe(
        v.array(AccountSchema),
        v.description(
          'The budget accounts (only included if `include_accounts=true` specified as query parameter)',
        ),
      ),
    ),
    currency_format: v.optional(CurrencyFormatSchema),
    date_format: v.optional(DateFormatSchema),
    first_month: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('The earliest budget month'),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    last_modified_on: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The last time any changes were made to the budget from either a web or mobile client',
        ),
      ),
    ),
    last_month: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('The latest budget month'),
      ),
    ),
    name: v.string(),
  }),
  v.metadata({ ref: 'BudgetSummary' }),
)

export type BudgetSummary = v.InferOutput<typeof BudgetSummarySchema>

export const CategorySchema = v.pipe(
  v.object({
    activity: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Activity amount in milliunits format'),
    ),
    balance: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Balance in milliunits format'),
    ),
    budgeted: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Budgeted amount in milliunits format'),
    ),
    category_group_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    deleted: v.pipe(
      v.boolean(),
      v.description(
        'Whether or not the category has been deleted.  Deleted categories will only be included in delta requests.',
      ),
    ),
    goal_cadence: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The goal cadence'),
      ),
    ),
    goal_cadence_frequency: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The goal cadence frequency'),
      ),
    ),
    goal_creation_month: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('The month a goal was created'),
      ),
    ),
    goal_day: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The day of the goal'),
      ),
    ),
    goal_months_to_budget: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of months, including the current month, left in the current goal period.',
        ),
      ),
    ),
    goal_overall_funded: v.optional(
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
        v.description('The total amount funded towards the goal within the current goal period.'),
      ),
    ),
    goal_overall_left: v.optional(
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
          'The amount of funding still needed to complete the goal within the current goal period.',
        ),
      ),
    ),
    goal_percentage_complete: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The percentage completion of the goal'),
      ),
    ),
    goal_target: v.optional(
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
        v.description('The goal target amount in milliunits'),
      ),
    ),
    goal_target_month: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'The original target month for the goal to be completed.  Only some goal types specify this date.',
        ),
      ),
    ),
    goal_type: v.optional(
      v.pipe(
        v.union([
          v.literal('TB'),
          v.literal('TBD'),
          v.literal('MF'),
          v.literal('NEED'),
          v.literal('DEBT'),
          v.null(),
        ]),
        v.description(
          "The type of goal, if the category has a goal (TB='Target Category Balance', TBD='Target Category Balance by Date', MF='Monthly Funding', NEED='Plan Your Spending')",
        ),
      ),
    ),
    goal_under_funded: v.optional(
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
          "The amount of funding still needed in the current month to stay on track towards completing the goal within the current goal period.  This amount will generally correspond to the 'Underfunded' amount in the web and mobile clients except when viewing a category with a Needed for Spending Goal in a future month.  The web and mobile clients will ignore any funding from a prior goal period when viewing category with a Needed for Spending Goal in a future month.",
        ),
      ),
    ),
    hidden: v.pipe(v.boolean(), v.description('Whether or not the category is hidden')),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.string(),
    note: v.optional(v.string()),
    original_category_group_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'If category is hidden this is the id of the category group it originally belonged to before it was hidden.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'Category' }),
)

export type Category = v.InferOutput<typeof CategorySchema>

export const CategoryGroupSchema = v.pipe(
  v.object({
    deleted: v.pipe(
      v.boolean(),
      v.description(
        'Whether or not the category group has been deleted.  Deleted category groups will only be included in delta requests.',
      ),
    ),
    hidden: v.pipe(v.boolean(), v.description('Whether or not the category group is hidden')),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.string(),
  }),
  v.metadata({ ref: 'CategoryGroup' }),
)

export type CategoryGroup = v.InferOutput<typeof CategoryGroupSchema>

export const MonthSummarySchema = v.pipe(
  v.object({
    activity: v.pipe(
      v.pipe(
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
        "The total amount of transactions in the month, excluding those categorized to 'Inflow: Ready to Assign'",
      ),
    ),
    age_of_money: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The Age of Money as of the month'),
      ),
    ),
    budgeted: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The total amount budgeted in the month'),
    ),
    deleted: v.pipe(
      v.boolean(),
      v.description(
        'Whether or not the month has been deleted.  Deleted months will only be included in delta requests.',
      ),
    ),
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
      v.description(
        "The total amount of transactions categorized to 'Inflow: Ready to Assign' in the month",
      ),
    ),
    month: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    note: v.optional(v.string()),
    to_be_budgeted: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description("The available amount for 'Ready to Assign'"),
    ),
  }),
  v.metadata({ ref: 'MonthSummary' }),
)

export type MonthSummary = v.InferOutput<typeof MonthSummarySchema>

export const MonthDetailSchema = v.pipe(
  v.intersect([
    MonthSummarySchema,
    v.object({
      categories: v.pipe(
        v.array(CategorySchema),
        v.description(
          'The budget month categories.  Amounts (budgeted, activity, balance, etc.) are specific to the {month} parameter specified.',
        ),
      ),
    }),
  ]),
  v.metadata({ ref: 'MonthDetail' }),
)

export type MonthDetail = v.InferOutput<typeof MonthDetailSchema>

export const PayeeLocationSchema = v.pipe(
  v.object({
    deleted: v.pipe(
      v.boolean(),
      v.description(
        'Whether or not the payee location has been deleted.  Deleted payee locations will only be included in delta requests.',
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    latitude: v.string(),
    longitude: v.string(),
    payee_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  v.metadata({ ref: 'PayeeLocation' }),
)

export type PayeeLocation = v.InferOutput<typeof PayeeLocationSchema>

export const PayeeSchema = v.pipe(
  v.object({
    deleted: v.pipe(
      v.boolean(),
      v.description(
        'Whether or not the payee has been deleted.  Deleted payees will only be included in delta requests.',
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.string(),
    transfer_account_id: v.optional(
      v.pipe(
        v.string(),
        v.description('If a transfer payee, the `account_id` to which this payee transfers to'),
      ),
    ),
  }),
  v.metadata({ ref: 'Payee' }),
)

export type Payee = v.InferOutput<typeof PayeeSchema>

export const ScheduledSubTransactionSchema = v.pipe(
  v.object({
    amount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The scheduled subtransaction amount in milliunits format'),
    ),
    category_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    deleted: v.pipe(
      v.boolean(),
      v.description(
        'Whether or not the scheduled subtransaction has been deleted.  Deleted scheduled subtransactions will only be included in delta requests.',
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    memo: v.optional(v.string()),
    payee_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    scheduled_transaction_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    transfer_account_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'If a transfer, the account_id which the scheduled subtransaction transfers to',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'ScheduledSubTransaction' }),
)

export type ScheduledSubTransaction = v.InferOutput<typeof ScheduledSubTransactionSchema>

export const ScheduledTransactionSummarySchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    amount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The scheduled transaction amount in milliunits format'),
    ),
    category_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    date_first: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The first date for which the Scheduled Transaction was scheduled.'),
    ),
    date_next: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The next date for which the Scheduled Transaction is scheduled.'),
    ),
    deleted: v.pipe(
      v.boolean(),
      v.description(
        'Whether or not the scheduled transaction has been deleted.  Deleted scheduled transactions will only be included in delta requests.',
      ),
    ),
    flag_color: v.optional(
      v.pipe(
        v.union([
          v.literal('red'),
          v.literal('orange'),
          v.literal('yellow'),
          v.literal('green'),
          v.literal('blue'),
          v.literal('purple'),
          v.null(),
        ]),
        v.description('The scheduled transaction flag'),
      ),
    ),
    frequency: v.picklist([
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
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    memo: v.optional(v.string()),
    payee_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    transfer_account_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('If a transfer, the account_id which the scheduled transaction transfers to'),
      ),
    ),
  }),
  v.metadata({ ref: 'ScheduledTransactionSummary' }),
)

export type ScheduledTransactionSummary = v.InferOutput<typeof ScheduledTransactionSummarySchema>

export const SubTransactionSchema = v.pipe(
  v.object({
    amount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The subtransaction amount in milliunits format'),
    ),
    category_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    category_name: v.optional(v.string()),
    deleted: v.pipe(
      v.boolean(),
      v.description(
        'Whether or not the subtransaction has been deleted.  Deleted subtransactions will only be included in delta requests.',
      ),
    ),
    id: v.string(),
    memo: v.optional(v.string()),
    payee_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    payee_name: v.optional(v.string()),
    transaction_id: v.string(),
    transfer_account_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('If a transfer, the account_id which the subtransaction transfers to'),
      ),
    ),
    transfer_transaction_id: v.optional(
      v.pipe(
        v.string(),
        v.description('If a transfer, the id of transaction on the other side of the transfer'),
      ),
    ),
  }),
  v.metadata({ ref: 'SubTransaction' }),
)

export type SubTransaction = v.InferOutput<typeof SubTransactionSchema>

export const TransactionSummarySchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    amount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The transaction amount in milliunits format'),
    ),
    approved: v.pipe(v.boolean(), v.description('Whether or not the transaction is approved')),
    category_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    cleared: v.pipe(
      v.picklist(['cleared', 'uncleared', 'reconciled']),
      v.description('The cleared status of the transaction'),
    ),
    date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The transaction date in ISO format (e.g. 2016-12-01)'),
    ),
    debt_transaction_type: v.optional(
      v.pipe(
        v.union([
          v.literal('payment'),
          v.literal('refund'),
          v.literal('fee'),
          v.literal('interest'),
          v.literal('escrow'),
          v.literal('balancedAdjustment'),
          v.literal('credit'),
          v.literal('charge'),
          v.null(),
        ]),
        v.description(
          'If the transaction is a debt/loan account transaction, the type of transaction',
        ),
      ),
    ),
    deleted: v.pipe(
      v.boolean(),
      v.description(
        'Whether or not the transaction has been deleted.  Deleted transactions will only be included in delta requests.',
      ),
    ),
    flag_color: v.optional(
      v.pipe(
        v.union([
          v.literal('red'),
          v.literal('orange'),
          v.literal('yellow'),
          v.literal('green'),
          v.literal('blue'),
          v.literal('purple'),
          v.null(),
        ]),
        v.description('The transaction flag'),
      ),
    ),
    id: v.string(),
    import_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "If the transaction was imported, this field is a unique (by account) import identifier.  If this transaction was imported through File Based Import or Direct Import and not through the API, the import_id will have the format: 'YNAB:[milliunit_amount]:[iso_date]:[occurrence]'.  For example, a transaction dated 2015-12-30 in the amount of -$294.23 USD would have an import_id of 'YNAB:-294230:2015-12-30:1'.  If a second transaction on the same account was imported and had the same date and same amount, its import_id would be 'YNAB:-294230:2015-12-30:2'.",
        ),
      ),
    ),
    import_payee_name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(200)),
        v.description(
          'If the transaction was imported, the payee name that was used when importing and before applying any payee rename rules',
        ),
      ),
    ),
    import_payee_name_original: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(200)),
        v.description(
          'If the transaction was imported, the original payee name as it appeared on the statement',
        ),
      ),
    ),
    matched_transaction_id: v.optional(
      v.pipe(
        v.string(),
        v.description('If transaction is matched, the id of the matched transaction'),
      ),
    ),
    memo: v.optional(v.string()),
    payee_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    transfer_account_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('If a transfer transaction, the account to which it transfers'),
      ),
    ),
    transfer_transaction_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'If a transfer transaction, the id of transaction on the other side of the transfer',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'TransactionSummary' }),
)

export type TransactionSummary = v.InferOutput<typeof TransactionSummarySchema>

export const BudgetDetailSchema = v.pipe(
  v.intersect([
    BudgetSummarySchema,
    v.partial(
      v.object({
        accounts: v.array(AccountSchema),
        categories: v.array(CategorySchema),
        category_groups: v.array(CategoryGroupSchema),
        months: v.array(MonthDetailSchema),
        payee_locations: v.array(PayeeLocationSchema),
        payees: v.array(PayeeSchema),
        scheduled_subtransactions: v.array(ScheduledSubTransactionSchema),
        scheduled_transactions: v.array(ScheduledTransactionSummarySchema),
        subtransactions: v.array(SubTransactionSchema),
        transactions: v.array(TransactionSummarySchema),
      }),
    ),
  ]),
  v.metadata({ ref: 'BudgetDetail' }),
)

export type BudgetDetail = v.InferOutput<typeof BudgetDetailSchema>

export const BudgetDetailResponseSchema = v.pipe(
  v.object({
    data: v.object({
      budget: BudgetDetailSchema,
      server_knowledge: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The knowledge of the server'),
      ),
    }),
  }),
  v.metadata({ ref: 'BudgetDetailResponse' }),
)

export type BudgetDetailResponse = v.InferOutput<typeof BudgetDetailResponseSchema>

export const BudgetSettingsSchema = v.pipe(
  v.object({ currency_format: CurrencyFormatSchema, date_format: DateFormatSchema }),
  v.metadata({ ref: 'BudgetSettings' }),
)

export type BudgetSettings = v.InferOutput<typeof BudgetSettingsSchema>

export const BudgetSettingsResponseSchema = v.pipe(
  v.object({ data: v.object({ settings: BudgetSettingsSchema }) }),
  v.metadata({ ref: 'BudgetSettingsResponse' }),
)

export type BudgetSettingsResponse = v.InferOutput<typeof BudgetSettingsResponseSchema>

export const BudgetSummaryResponseSchema = v.pipe(
  v.object({
    data: v.object({
      budgets: v.array(BudgetSummarySchema),
      default_budget: v.optional(BudgetSummarySchema),
    }),
  }),
  v.metadata({ ref: 'BudgetSummaryResponse' }),
)

export type BudgetSummaryResponse = v.InferOutput<typeof BudgetSummaryResponseSchema>

export const BulkResponseSchema = v.pipe(
  v.object({
    data: v.object({
      bulk: v.object({
        duplicate_import_ids: v.pipe(
          v.array(v.string()),
          v.description(
            'If any Transactions were not created because they had an `import_id` matching a transaction already on the same account, the specified import_id(s) will be included in this list.',
          ),
        ),
        transaction_ids: v.pipe(
          v.array(v.string()),
          v.description('The list of Transaction ids that were created.'),
        ),
      }),
    }),
  }),
  v.metadata({ ref: 'BulkResponse' }),
)

export type BulkResponse = v.InferOutput<typeof BulkResponseSchema>

export const SaveSubTransactionSchema = v.pipe(
  v.object({
    amount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The subtransaction amount in milliunits format.'),
    ),
    category_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'The category for the subtransaction.  Credit Card Payment categories are not permitted and will be ignored if supplied.',
        ),
      ),
    ),
    memo: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
    payee_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The payee for the subtransaction.'),
      ),
    ),
    payee_name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50)),
        v.description(
          'The payee name.  If a `payee_name` value is provided and `payee_id` has a null value, the `payee_name` value will be used to resolve the payee by either (1) a matching payee rename rule (only if import_id is also specified on parent transaction) or (2) a payee with the same name or (3) creation of a new payee.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'SaveSubTransaction' }),
)

export type SaveSubTransaction = v.InferOutput<typeof SaveSubTransactionSchema>

export const SaveTransactionWithOptionalFieldsSchema = v.pipe(
  v.partial(
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      amount: v.pipe(
        v.pipe(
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
          'The transaction amount in milliunits format.  Split transaction amounts cannot be changed and if a different amount is supplied it will be ignored.',
        ),
      ),
      approved: v.pipe(
        v.boolean(),
        v.description(
          'Whether or not the transaction is approved.  If not supplied, transaction will be unapproved by default.',
        ),
      ),
      category_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'The category for the transaction.  To configure a split transaction, you can specify null for `category_id` and provide a `subtransactions` array as part of the transaction object.  If an existing transaction is a split, the `category_id` cannot be changed.  Credit Card Payment categories are not permitted and will be ignored if supplied.',
        ),
      ),
      cleared: v.pipe(
        v.picklist(['cleared', 'uncleared', 'reconciled']),
        v.description('The cleared status of the transaction'),
      ),
      date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'The transaction date in ISO format (e.g. 2016-12-01).  Future dates (scheduled transactions) are not permitted.  Split transaction dates cannot be changed and if a different date is supplied it will be ignored.',
        ),
      ),
      flag_color: v.pipe(
        v.union([
          v.literal('red'),
          v.literal('orange'),
          v.literal('yellow'),
          v.literal('green'),
          v.literal('blue'),
          v.literal('purple'),
          v.null(),
        ]),
        v.description('The transaction flag'),
      ),
      import_id: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(36)),
        v.description(
          'If specified, the new transaction will be assigned this `import_id` and considered "imported".  We will also attempt to match this imported transaction to an existing "user-entered" transation on the same account, with the same amount, and with a date +/-10 days from the imported transaction date.<br><br>Transactions imported through File Based Import or Direct Import (not through the API) are assigned an import_id in the format: \'YNAB:[milliunit_amount]:[iso_date]:[occurrence]\'. For example, a transaction dated 2015-12-30 in the amount of -$294.23 USD would have an import_id of \'YNAB:-294230:2015-12-30:1\'.  If a second transaction on the same account was imported and had the same date and same amount, its import_id would be \'YNAB:-294230:2015-12-30:2\'.  Using a consistent format will prevent duplicates through Direct Import and File Based Import.<br><br>If import_id is omitted or specified as null, the transaction will be treated as a "user-entered" transaction. As such, it will be eligible to be matched against transactions later being imported (via DI, FBI, or API).',
        ),
      ),
      memo: v.pipe(v.string(), v.maxCodePoints(200)),
      payee_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'The payee for the transaction.  To create a transfer between two accounts, use the account transfer payee pointing to the target account.  Account transfer payees are specified as `tranfer_payee_id` on the account resource.',
        ),
      ),
      payee_name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50)),
        v.description(
          'The payee name.  If a `payee_name` value is provided and `payee_id` has a null value, the `payee_name` value will be used to resolve the payee by either (1) a matching payee rename rule (only if `import_id` is also specified) or (2) a payee with the same name or (3) creation of a new payee.',
        ),
      ),
      subtransactions: v.pipe(
        v.array(SaveSubTransactionSchema),
        v.description(
          'An array of subtransactions to configure a transaction as a split.  Updating `subtransactions` on an existing split transaction is not supported.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'SaveTransactionWithOptionalFields' }),
)

export type SaveTransactionWithOptionalFields = v.InferOutput<
  typeof SaveTransactionWithOptionalFieldsSchema
>

export const SaveTransactionSchema = v.pipe(
  v.intersect([v.any(), SaveTransactionWithOptionalFieldsSchema]),
  v.metadata({ ref: 'SaveTransaction' }),
)

export type SaveTransaction = v.InferOutput<typeof SaveTransactionSchema>

export const BulkTransactionsSchema = v.pipe(
  v.object({ transactions: v.array(SaveTransactionSchema) }),
  v.metadata({ ref: 'BulkTransactions' }),
)

export type BulkTransactions = v.InferOutput<typeof BulkTransactionsSchema>

export const CategoryGroupWithCategoriesSchema = v.pipe(
  v.intersect([
    CategoryGroupSchema,
    v.object({
      categories: v.pipe(
        v.array(CategorySchema),
        v.description(
          'Category group categories.  Amounts (budgeted, activity, balance, etc.) are specific to the current budget month (UTC).',
        ),
      ),
    }),
  ]),
  v.metadata({ ref: 'CategoryGroupWithCategories' }),
)

export type CategoryGroupWithCategories = v.InferOutput<typeof CategoryGroupWithCategoriesSchema>

export const CategoriesResponseSchema = v.pipe(
  v.object({
    data: v.object({
      category_groups: v.array(CategoryGroupWithCategoriesSchema),
      server_knowledge: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The knowledge of the server'),
      ),
    }),
  }),
  v.metadata({ ref: 'CategoriesResponse' }),
)

export type CategoriesResponse = v.InferOutput<typeof CategoriesResponseSchema>

export const CategoryResponseSchema = v.pipe(
  v.object({ data: v.object({ category: CategorySchema }) }),
  v.metadata({ ref: 'CategoryResponse' }),
)

export type CategoryResponse = v.InferOutput<typeof CategoryResponseSchema>

export const ErrorDetailSchema = v.pipe(
  v.object({ detail: v.string(), id: v.string(), name: v.string() }),
  v.metadata({ ref: 'ErrorDetail' }),
)

export type ErrorDetail = v.InferOutput<typeof ErrorDetailSchema>

export const ErrorResponseSchema = v.pipe(
  v.object({ error: ErrorDetailSchema }),
  v.metadata({ ref: 'ErrorResponse' }),
)

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const HybridTransactionSchema = v.pipe(
  v.intersect([
    TransactionSummarySchema,
    v.object({
      account_name: v.string(),
      category_name: v.optional(v.string()),
      parent_transaction_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'For subtransaction types, this is the id of the parent transaction.  For transaction types, this id will be always be null.',
          ),
        ),
      ),
      payee_name: v.optional(v.string()),
      type: v.pipe(
        v.picklist(['transaction', 'subtransaction']),
        v.description(
          'Whether the hybrid transaction represents a regular transaction or a subtransaction',
        ),
      ),
    }),
  ]),
  v.metadata({ ref: 'HybridTransaction' }),
)

export type HybridTransaction = v.InferOutput<typeof HybridTransactionSchema>

export const HybridTransactionsResponseSchema = v.pipe(
  v.object({
    data: v.object({
      server_knowledge: v.optional(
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
          v.description('The knowledge of the server'),
        ),
      ),
      transactions: v.array(HybridTransactionSchema),
    }),
  }),
  v.metadata({ ref: 'HybridTransactionsResponse' }),
)

export type HybridTransactionsResponse = v.InferOutput<typeof HybridTransactionsResponseSchema>

export const MonthDetailResponseSchema = v.pipe(
  v.object({ data: v.object({ month: MonthDetailSchema }) }),
  v.metadata({ ref: 'MonthDetailResponse' }),
)

export type MonthDetailResponse = v.InferOutput<typeof MonthDetailResponseSchema>

export const MonthSummariesResponseSchema = v.pipe(
  v.object({
    data: v.object({
      months: v.array(MonthSummarySchema),
      server_knowledge: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The knowledge of the server'),
      ),
    }),
  }),
  v.metadata({ ref: 'MonthSummariesResponse' }),
)

export type MonthSummariesResponse = v.InferOutput<typeof MonthSummariesResponseSchema>

export const SaveMonthCategorySchema = v.pipe(
  v.object({
    budgeted: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Budgeted amount in milliunits format'),
    ),
  }),
  v.metadata({ ref: 'SaveMonthCategory' }),
)

export type SaveMonthCategory = v.InferOutput<typeof SaveMonthCategorySchema>

export const PatchMonthCategoryWrapperSchema = v.pipe(
  v.object({ category: SaveMonthCategorySchema }),
  v.metadata({ ref: 'PatchMonthCategoryWrapper' }),
)

export type PatchMonthCategoryWrapper = v.InferOutput<typeof PatchMonthCategoryWrapperSchema>

export const SaveTransactionWithIdSchema = v.pipe(
  v.intersect([v.partial(v.object({ id: v.string() })), SaveTransactionWithOptionalFieldsSchema]),
  v.metadata({ ref: 'SaveTransactionWithId' }),
)

export type SaveTransactionWithId = v.InferOutput<typeof SaveTransactionWithIdSchema>

export const PatchTransactionsWrapperSchema = v.pipe(
  v.object({ transactions: v.array(SaveTransactionWithIdSchema) }),
  v.metadata({ ref: 'PatchTransactionsWrapper' }),
)

export type PatchTransactionsWrapper = v.InferOutput<typeof PatchTransactionsWrapperSchema>

export const PayeeLocationResponseSchema = v.pipe(
  v.object({ data: v.object({ payee_location: PayeeLocationSchema }) }),
  v.metadata({ ref: 'PayeeLocationResponse' }),
)

export type PayeeLocationResponse = v.InferOutput<typeof PayeeLocationResponseSchema>

export const PayeeLocationsResponseSchema = v.pipe(
  v.object({ data: v.object({ payee_locations: v.array(PayeeLocationSchema) }) }),
  v.metadata({ ref: 'PayeeLocationsResponse' }),
)

export type PayeeLocationsResponse = v.InferOutput<typeof PayeeLocationsResponseSchema>

export const PayeeResponseSchema = v.pipe(
  v.object({ data: v.object({ payee: PayeeSchema }) }),
  v.metadata({ ref: 'PayeeResponse' }),
)

export type PayeeResponse = v.InferOutput<typeof PayeeResponseSchema>

export const PayeesResponseSchema = v.pipe(
  v.object({
    data: v.object({
      payees: v.array(PayeeSchema),
      server_knowledge: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The knowledge of the server'),
      ),
    }),
  }),
  v.metadata({ ref: 'PayeesResponse' }),
)

export type PayeesResponse = v.InferOutput<typeof PayeesResponseSchema>

export const SaveAccountSchema = v.pipe(
  v.object({
    balance: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The current balance of the account in milliunits format'),
    ),
    name: v.pipe(v.string(), v.description('The name of the account')),
    type: AccountTypeSchema,
  }),
  v.metadata({ ref: 'SaveAccount' }),
)

export type SaveAccount = v.InferOutput<typeof SaveAccountSchema>

export const PostAccountWrapperSchema = v.pipe(
  v.object({ account: SaveAccountSchema }),
  v.metadata({ ref: 'PostAccountWrapper' }),
)

export type PostAccountWrapper = v.InferOutput<typeof PostAccountWrapperSchema>

export const PostTransactionsWrapperSchema = v.pipe(
  v.partial(
    v.object({ transaction: SaveTransactionSchema, transactions: v.array(SaveTransactionSchema) }),
  ),
  v.metadata({ ref: 'PostTransactionsWrapper' }),
)

export type PostTransactionsWrapper = v.InferOutput<typeof PostTransactionsWrapperSchema>

export const PutTransactionWrapperSchema = v.pipe(
  v.object({ transaction: SaveTransactionSchema }),
  v.metadata({ ref: 'PutTransactionWrapper' }),
)

export type PutTransactionWrapper = v.InferOutput<typeof PutTransactionWrapperSchema>

export const SaveCategoryResponseSchema = v.pipe(
  v.object({
    data: v.object({
      category: CategorySchema,
      server_knowledge: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The knowledge of the server'),
      ),
    }),
  }),
  v.metadata({ ref: 'SaveCategoryResponse' }),
)

export type SaveCategoryResponse = v.InferOutput<typeof SaveCategoryResponseSchema>

export const TransactionDetailSchema = v.pipe(
  v.intersect([
    TransactionSummarySchema,
    v.object({
      account_name: v.string(),
      category_name: v.optional(v.string()),
      payee_name: v.optional(v.string()),
      subtransactions: v.pipe(
        v.array(SubTransactionSchema),
        v.description('If a split transaction, the subtransactions.'),
      ),
    }),
  ]),
  v.metadata({ ref: 'TransactionDetail' }),
)

export type TransactionDetail = v.InferOutput<typeof TransactionDetailSchema>

export const SaveTransactionsResponseSchema = v.pipe(
  v.object({
    data: v.object({
      duplicate_import_ids: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'If multiple transactions were specified, a list of import_ids that were not created because of an existing `import_id` found on the same account',
          ),
        ),
      ),
      server_knowledge: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The knowledge of the server'),
      ),
      transaction: v.optional(TransactionDetailSchema),
      transaction_ids: v.pipe(
        v.array(v.string()),
        v.description('The transaction ids that were saved'),
      ),
      transactions: v.optional(
        v.pipe(
          v.array(TransactionDetailSchema),
          v.description(
            'If multiple transactions were specified, the transactions that were saved',
          ),
        ),
      ),
    }),
  }),
  v.metadata({ ref: 'SaveTransactionsResponse' }),
)

export type SaveTransactionsResponse = v.InferOutput<typeof SaveTransactionsResponseSchema>

export const ScheduledTransactionDetailSchema = v.pipe(
  v.intersect([
    ScheduledTransactionSummarySchema,
    v.object({
      account_name: v.string(),
      category_name: v.optional(v.string()),
      payee_name: v.optional(v.string()),
      subtransactions: v.pipe(
        v.array(ScheduledSubTransactionSchema),
        v.description('If a split scheduled transaction, the subtransactions.'),
      ),
    }),
  ]),
  v.metadata({ ref: 'ScheduledTransactionDetail' }),
)

export type ScheduledTransactionDetail = v.InferOutput<typeof ScheduledTransactionDetailSchema>

export const ScheduledTransactionResponseSchema = v.pipe(
  v.object({ data: v.object({ scheduled_transaction: ScheduledTransactionDetailSchema }) }),
  v.metadata({ ref: 'ScheduledTransactionResponse' }),
)

export type ScheduledTransactionResponse = v.InferOutput<typeof ScheduledTransactionResponseSchema>

export const ScheduledTransactionsResponseSchema = v.pipe(
  v.object({
    data: v.object({
      scheduled_transactions: v.array(ScheduledTransactionDetailSchema),
      server_knowledge: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The knowledge of the server'),
      ),
    }),
  }),
  v.metadata({ ref: 'ScheduledTransactionsResponse' }),
)

export type ScheduledTransactionsResponse = v.InferOutput<
  typeof ScheduledTransactionsResponseSchema
>

export const TransactionResponseSchema = v.pipe(
  v.object({ data: v.object({ transaction: TransactionDetailSchema }) }),
  v.metadata({ ref: 'TransactionResponse' }),
)

export type TransactionResponse = v.InferOutput<typeof TransactionResponseSchema>

export const TransactionsImportResponseSchema = v.pipe(
  v.object({
    data: v.object({
      transaction_ids: v.pipe(
        v.array(v.string()),
        v.description('The list of transaction ids that were imported.'),
      ),
    }),
  }),
  v.metadata({ ref: 'TransactionsImportResponse' }),
)

export type TransactionsImportResponse = v.InferOutput<typeof TransactionsImportResponseSchema>

export const TransactionsResponseSchema = v.pipe(
  v.object({
    data: v.object({
      server_knowledge: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The knowledge of the server'),
      ),
      transactions: v.array(TransactionDetailSchema),
    }),
  }),
  v.metadata({ ref: 'TransactionsResponse' }),
)

export type TransactionsResponse = v.InferOutput<typeof TransactionsResponseSchema>

export const UserSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  v.metadata({ ref: 'User' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const UserResponseSchema = v.pipe(
  v.object({ data: v.object({ user: UserSchema }) }),
  v.metadata({ ref: 'UserResponse' }),
)

export type UserResponse = v.InferOutput<typeof UserResponseSchema>

export const BearerSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }
