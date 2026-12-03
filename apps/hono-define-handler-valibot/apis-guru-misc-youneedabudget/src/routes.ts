import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const LoanAccountPeriodicValueSchema = v.record(
  v.string(),
  v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
)

export type LoanAccountPeriodicValue = v.InferOutput<typeof LoanAccountPeriodicValueSchema>

export const AccountTypeSchema = v.pipe(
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
)

export type AccountType = v.InferOutput<typeof AccountTypeSchema>

export const AccountSchema = v.object({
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
})

export type Account = v.InferOutput<typeof AccountSchema>

export const AccountResponseSchema = v.object({ data: v.object({ account: AccountSchema }) })

export type AccountResponse = v.InferOutput<typeof AccountResponseSchema>

export const AccountsResponseSchema = v.object({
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
})

export type AccountsResponse = v.InferOutput<typeof AccountsResponseSchema>

export const CurrencyFormatSchema = v.pipe(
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
)

export type CurrencyFormat = v.InferOutput<typeof CurrencyFormatSchema>

export const DateFormatSchema = v.pipe(
  v.object({ format: v.string() }),
  v.description(
    'The date format setting for the budget.  In some cases the format will not be available and will be specified as null.',
  ),
)

export type DateFormat = v.InferOutput<typeof DateFormatSchema>

export const BudgetSummarySchema = v.object({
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
})

export type BudgetSummary = v.InferOutput<typeof BudgetSummarySchema>

export const CategorySchema = v.object({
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
})

export type Category = v.InferOutput<typeof CategorySchema>

export const CategoryGroupSchema = v.object({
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
})

export type CategoryGroup = v.InferOutput<typeof CategoryGroupSchema>

export const MonthSummarySchema = v.object({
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
})

export type MonthSummary = v.InferOutput<typeof MonthSummarySchema>

export const MonthDetailSchema = v.intersect([
  MonthSummarySchema,
  v.object({
    categories: v.pipe(
      v.array(CategorySchema),
      v.description(
        'The budget month categories.  Amounts (budgeted, activity, balance, etc.) are specific to the {month} parameter specified.',
      ),
    ),
  }),
])

export type MonthDetail = v.InferOutput<typeof MonthDetailSchema>

export const PayeeLocationSchema = v.object({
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
})

export type PayeeLocation = v.InferOutput<typeof PayeeLocationSchema>

export const PayeeSchema = v.object({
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
})

export type Payee = v.InferOutput<typeof PayeeSchema>

export const ScheduledSubTransactionSchema = v.object({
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
})

export type ScheduledSubTransaction = v.InferOutput<typeof ScheduledSubTransactionSchema>

export const ScheduledTransactionSummarySchema = v.object({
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
})

export type ScheduledTransactionSummary = v.InferOutput<typeof ScheduledTransactionSummarySchema>

export const SubTransactionSchema = v.object({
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
})

export type SubTransaction = v.InferOutput<typeof SubTransactionSchema>

export const TransactionSummarySchema = v.object({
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
})

export type TransactionSummary = v.InferOutput<typeof TransactionSummarySchema>

export const BudgetDetailSchema = v.intersect([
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
])

export type BudgetDetail = v.InferOutput<typeof BudgetDetailSchema>

export const BudgetDetailResponseSchema = v.object({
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
})

export type BudgetDetailResponse = v.InferOutput<typeof BudgetDetailResponseSchema>

export const BudgetSettingsSchema = v.object({
  currency_format: CurrencyFormatSchema,
  date_format: DateFormatSchema,
})

export type BudgetSettings = v.InferOutput<typeof BudgetSettingsSchema>

export const BudgetSettingsResponseSchema = v.object({
  data: v.object({ settings: BudgetSettingsSchema }),
})

export type BudgetSettingsResponse = v.InferOutput<typeof BudgetSettingsResponseSchema>

export const BudgetSummaryResponseSchema = v.object({
  data: v.object({
    budgets: v.array(BudgetSummarySchema),
    default_budget: v.optional(BudgetSummarySchema),
  }),
})

export type BudgetSummaryResponse = v.InferOutput<typeof BudgetSummaryResponseSchema>

export const BulkResponseSchema = v.object({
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
})

export type BulkResponse = v.InferOutput<typeof BulkResponseSchema>

export const SaveSubTransactionSchema = v.object({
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
})

export type SaveSubTransaction = v.InferOutput<typeof SaveSubTransactionSchema>

export const SaveTransactionWithOptionalFieldsSchema = v.partial(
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
)

export type SaveTransactionWithOptionalFields = v.InferOutput<
  typeof SaveTransactionWithOptionalFieldsSchema
>

export const SaveTransactionSchema = v.intersect([v.any(), SaveTransactionWithOptionalFieldsSchema])

export type SaveTransaction = v.InferOutput<typeof SaveTransactionSchema>

export const BulkTransactionsSchema = v.object({ transactions: v.array(SaveTransactionSchema) })

export type BulkTransactions = v.InferOutput<typeof BulkTransactionsSchema>

export const CategoryGroupWithCategoriesSchema = v.intersect([
  CategoryGroupSchema,
  v.object({
    categories: v.pipe(
      v.array(CategorySchema),
      v.description(
        'Category group categories.  Amounts (budgeted, activity, balance, etc.) are specific to the current budget month (UTC).',
      ),
    ),
  }),
])

export type CategoryGroupWithCategories = v.InferOutput<typeof CategoryGroupWithCategoriesSchema>

export const CategoriesResponseSchema = v.object({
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
})

export type CategoriesResponse = v.InferOutput<typeof CategoriesResponseSchema>

export const CategoryResponseSchema = v.object({ data: v.object({ category: CategorySchema }) })

export type CategoryResponse = v.InferOutput<typeof CategoryResponseSchema>

export const ErrorDetailSchema = v.object({ detail: v.string(), id: v.string(), name: v.string() })

export type ErrorDetail = v.InferOutput<typeof ErrorDetailSchema>

export const ErrorResponseSchema = v.object({ error: ErrorDetailSchema })

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const HybridTransactionSchema = v.intersect([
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
])

export type HybridTransaction = v.InferOutput<typeof HybridTransactionSchema>

export const HybridTransactionsResponseSchema = v.object({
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
})

export type HybridTransactionsResponse = v.InferOutput<typeof HybridTransactionsResponseSchema>

export const MonthDetailResponseSchema = v.object({ data: v.object({ month: MonthDetailSchema }) })

export type MonthDetailResponse = v.InferOutput<typeof MonthDetailResponseSchema>

export const MonthSummariesResponseSchema = v.object({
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
})

export type MonthSummariesResponse = v.InferOutput<typeof MonthSummariesResponseSchema>

export const SaveMonthCategorySchema = v.object({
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
})

export type SaveMonthCategory = v.InferOutput<typeof SaveMonthCategorySchema>

export const PatchMonthCategoryWrapperSchema = v.object({ category: SaveMonthCategorySchema })

export type PatchMonthCategoryWrapper = v.InferOutput<typeof PatchMonthCategoryWrapperSchema>

export const SaveTransactionWithIdSchema = v.intersect([
  v.partial(v.object({ id: v.string() })),
  SaveTransactionWithOptionalFieldsSchema,
])

export type SaveTransactionWithId = v.InferOutput<typeof SaveTransactionWithIdSchema>

export const PatchTransactionsWrapperSchema = v.object({
  transactions: v.array(SaveTransactionWithIdSchema),
})

export type PatchTransactionsWrapper = v.InferOutput<typeof PatchTransactionsWrapperSchema>

export const PayeeLocationResponseSchema = v.object({
  data: v.object({ payee_location: PayeeLocationSchema }),
})

export type PayeeLocationResponse = v.InferOutput<typeof PayeeLocationResponseSchema>

export const PayeeLocationsResponseSchema = v.object({
  data: v.object({ payee_locations: v.array(PayeeLocationSchema) }),
})

export type PayeeLocationsResponse = v.InferOutput<typeof PayeeLocationsResponseSchema>

export const PayeeResponseSchema = v.object({ data: v.object({ payee: PayeeSchema }) })

export type PayeeResponse = v.InferOutput<typeof PayeeResponseSchema>

export const PayeesResponseSchema = v.object({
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
})

export type PayeesResponse = v.InferOutput<typeof PayeesResponseSchema>

export const SaveAccountSchema = v.object({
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
})

export type SaveAccount = v.InferOutput<typeof SaveAccountSchema>

export const PostAccountWrapperSchema = v.object({ account: SaveAccountSchema })

export type PostAccountWrapper = v.InferOutput<typeof PostAccountWrapperSchema>

export const PostTransactionsWrapperSchema = v.partial(
  v.object({ transaction: SaveTransactionSchema, transactions: v.array(SaveTransactionSchema) }),
)

export type PostTransactionsWrapper = v.InferOutput<typeof PostTransactionsWrapperSchema>

export const PutTransactionWrapperSchema = v.object({ transaction: SaveTransactionSchema })

export type PutTransactionWrapper = v.InferOutput<typeof PutTransactionWrapperSchema>

export const SaveCategoryResponseSchema = v.object({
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
})

export type SaveCategoryResponse = v.InferOutput<typeof SaveCategoryResponseSchema>

export const TransactionDetailSchema = v.intersect([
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
])

export type TransactionDetail = v.InferOutput<typeof TransactionDetailSchema>

export const SaveTransactionsResponseSchema = v.object({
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
        v.description('If multiple transactions were specified, the transactions that were saved'),
      ),
    ),
  }),
})

export type SaveTransactionsResponse = v.InferOutput<typeof SaveTransactionsResponseSchema>

export const ScheduledTransactionDetailSchema = v.intersect([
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
])

export type ScheduledTransactionDetail = v.InferOutput<typeof ScheduledTransactionDetailSchema>

export const ScheduledTransactionResponseSchema = v.object({
  data: v.object({ scheduled_transaction: ScheduledTransactionDetailSchema }),
})

export type ScheduledTransactionResponse = v.InferOutput<typeof ScheduledTransactionResponseSchema>

export const ScheduledTransactionsResponseSchema = v.object({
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
})

export type ScheduledTransactionsResponse = v.InferOutput<
  typeof ScheduledTransactionsResponseSchema
>

export const TransactionResponseSchema = v.object({
  data: v.object({ transaction: TransactionDetailSchema }),
})

export type TransactionResponse = v.InferOutput<typeof TransactionResponseSchema>

export const TransactionsImportResponseSchema = v.object({
  data: v.object({
    transaction_ids: v.pipe(
      v.array(v.string()),
      v.description('The list of transaction ids that were imported.'),
    ),
  }),
})

export type TransactionsImportResponse = v.InferOutput<typeof TransactionsImportResponseSchema>

export const TransactionsResponseSchema = v.object({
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
})

export type TransactionsResponse = v.InferOutput<typeof TransactionsResponseSchema>

export const UserSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type User = v.InferOutput<typeof UserSchema>

export const UserResponseSchema = v.object({ data: v.object({ user: UserSchema }) })

export type UserResponse = v.InferOutput<typeof UserResponseSchema>

export const BearerSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }

export const getBudgetsHandler = defineHandler({
  query: v.partial(
    v.object({
      include_accounts: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: BudgetSummaryResponseSchema,
})

export const getBudgetsBudgetIdHandler = defineHandler({
  param: v.object({ budget_id: v.string() }),
  query: v.partial(
    v.object({
      last_knowledge_of_server: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  response: BudgetDetailResponseSchema,
})

export const getBudgetsBudgetIdAccountsHandler = defineHandler({
  param: v.object({ budget_id: v.string() }),
  query: v.partial(
    v.object({
      last_knowledge_of_server: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  response: AccountsResponseSchema,
})

export const postBudgetsBudgetIdAccountsHandler = defineHandler({
  param: v.object({ budget_id: v.string() }),
  json: PostAccountWrapperSchema,
  response: AccountResponseSchema,
})

export const getBudgetsBudgetIdAccountsAccountIdHandler = defineHandler({
  param: v.object({
    budget_id: v.string(),
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: AccountResponseSchema,
})

export const getBudgetsBudgetIdAccountsAccountIdTransactionsHandler = defineHandler({
  param: v.object({ budget_id: v.string(), account_id: v.string() }),
  query: v.partial(
    v.object({
      since_date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      type: v.picklist(['uncategorized', 'unapproved']),
      last_knowledge_of_server: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  response: TransactionsResponseSchema,
})

export const getBudgetsBudgetIdCategoriesHandler = defineHandler({
  param: v.object({ budget_id: v.string() }),
  query: v.partial(
    v.object({
      last_knowledge_of_server: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  response: CategoriesResponseSchema,
})

export const getBudgetsBudgetIdCategoriesCategoryIdHandler = defineHandler({
  param: v.object({ budget_id: v.string(), category_id: v.string() }),
  response: CategoryResponseSchema,
})

export const getBudgetsBudgetIdCategoriesCategoryIdTransactionsHandler = defineHandler({
  param: v.object({ budget_id: v.string(), category_id: v.string() }),
  query: v.partial(
    v.object({
      since_date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      type: v.picklist(['uncategorized', 'unapproved']),
      last_knowledge_of_server: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  response: HybridTransactionsResponseSchema,
})

export const getBudgetsBudgetIdMonthsHandler = defineHandler({
  param: v.object({ budget_id: v.string() }),
  query: v.partial(
    v.object({
      last_knowledge_of_server: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  response: MonthSummariesResponseSchema,
})

export const getBudgetsBudgetIdMonthsMonthHandler = defineHandler({
  param: v.object({
    budget_id: v.string(),
    month: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  }),
  response: MonthDetailResponseSchema,
})

export const getBudgetsBudgetIdMonthsMonthCategoriesCategoryIdHandler = defineHandler({
  param: v.object({
    budget_id: v.string(),
    month: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    category_id: v.string(),
  }),
  response: CategoryResponseSchema,
})

export const patchBudgetsBudgetIdMonthsMonthCategoriesCategoryIdHandler = defineHandler({
  param: v.object({
    budget_id: v.string(),
    month: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    category_id: v.string(),
  }),
  json: PatchMonthCategoryWrapperSchema,
  response: SaveCategoryResponseSchema,
})

export const getBudgetsBudgetIdPayeeLocationsHandler = defineHandler({
  param: v.object({ budget_id: v.string() }),
  response: PayeeLocationsResponseSchema,
})

export const getBudgetsBudgetIdPayeeLocationsPayeeLocationIdHandler = defineHandler({
  param: v.object({ budget_id: v.string(), payee_location_id: v.string() }),
  response: PayeeLocationResponseSchema,
})

export const getBudgetsBudgetIdPayeesHandler = defineHandler({
  param: v.object({ budget_id: v.string() }),
  query: v.partial(
    v.object({
      last_knowledge_of_server: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  response: PayeesResponseSchema,
})

export const getBudgetsBudgetIdPayeesPayeeIdHandler = defineHandler({
  param: v.object({ budget_id: v.string(), payee_id: v.string() }),
  response: PayeeResponseSchema,
})

export const getBudgetsBudgetIdPayeesPayeeIdPayeeLocationsHandler = defineHandler({
  param: v.object({ budget_id: v.string(), payee_id: v.string() }),
  response: PayeeLocationsResponseSchema,
})

export const getBudgetsBudgetIdPayeesPayeeIdTransactionsHandler = defineHandler({
  param: v.object({ budget_id: v.string(), payee_id: v.string() }),
  query: v.partial(
    v.object({
      since_date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      type: v.picklist(['uncategorized', 'unapproved']),
      last_knowledge_of_server: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  response: HybridTransactionsResponseSchema,
})

export const getBudgetsBudgetIdScheduledTransactionsHandler = defineHandler({
  param: v.object({ budget_id: v.string() }),
  query: v.partial(
    v.object({
      last_knowledge_of_server: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  response: ScheduledTransactionsResponseSchema,
})

export const getBudgetsBudgetIdScheduledTransactionsScheduledTransactionIdHandler = defineHandler({
  param: v.object({ budget_id: v.string(), scheduled_transaction_id: v.string() }),
  response: ScheduledTransactionResponseSchema,
})

export const getBudgetsBudgetIdSettingsHandler = defineHandler({
  param: v.object({ budget_id: v.string() }),
  response: BudgetSettingsResponseSchema,
})

export const getBudgetsBudgetIdTransactionsHandler = defineHandler({
  param: v.object({ budget_id: v.string() }),
  query: v.partial(
    v.object({
      since_date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      type: v.picklist(['uncategorized', 'unapproved']),
      last_knowledge_of_server: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  response: TransactionsResponseSchema,
})

export const postBudgetsBudgetIdTransactionsHandler = defineHandler({
  param: v.object({ budget_id: v.string() }),
  json: PostTransactionsWrapperSchema,
  response: SaveTransactionsResponseSchema,
})

export const patchBudgetsBudgetIdTransactionsHandler = defineHandler({
  param: v.object({ budget_id: v.string() }),
  json: PatchTransactionsWrapperSchema,
  response: SaveTransactionsResponseSchema,
})

export const postBudgetsBudgetIdTransactionsBulkHandler = defineHandler({
  param: v.object({ budget_id: v.string() }),
  json: BulkTransactionsSchema,
  response: BulkResponseSchema,
})

export const postBudgetsBudgetIdTransactionsImportHandler = defineHandler({
  param: v.object({ budget_id: v.string() }),
  response: TransactionsImportResponseSchema,
})

export const getBudgetsBudgetIdTransactionsTransactionIdHandler = defineHandler({
  param: v.object({ budget_id: v.string(), transaction_id: v.string() }),
  response: TransactionResponseSchema,
})

export const putBudgetsBudgetIdTransactionsTransactionIdHandler = defineHandler({
  param: v.object({ budget_id: v.string(), transaction_id: v.string() }),
  json: PutTransactionWrapperSchema,
  response: TransactionResponseSchema,
})

export const deleteBudgetsBudgetIdTransactionsTransactionIdHandler = defineHandler({
  param: v.object({ budget_id: v.string(), transaction_id: v.string() }),
  response: TransactionResponseSchema,
})

export const getUserHandler = defineHandler({ response: UserResponseSchema })
