import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const ScenarioSchema = type({
  'achieve_date?': type('string').describe('For goals, the date that they should be achieved by.'),
  'closing_balance?': type('number').describe('The closing balance of the scenario.'),
  'closing_balance_date?': type('string').describe('The date of the closing balance.'),
  'created_at?': type('string').describe('When the scenario was created.'),
  'current_balance?': type('number').describe('The current balance of the scenario.'),
  'current_balance_date?': type('string').describe('The date of the current balance.'),
  'current_balance_exchange_rate?': type('number').describe(
    "The exchange rate between the scenario's currency and the user's base currency, when different. If the currencies are the same, null is returned.",
  ),
  'current_balance_in_base_currency?': type('number').describe(
    "The current balance of the scenario in the user's base currency.",
  ),
  'description?': type('string').describe('A short description of what the scenario is modelling.'),
  'id?': type('number.integer').describe('The unique identifier of the scenario.'),
  'interest_rate?': type('number').describe(
    'The amount of interest to apply to the balance. Will apply periodically depending on what `interest_rate_repeat_id` is set to.',
  ),
  'interest_rate_repeat_id?': type('number.integer').describe(
    'A number representing how often the interest should be applied. 0 is used for no interest, 2 is weekly, 3 is fortnightly, 4 is monthly, 5 is yearly and 7 for quarterly.',
  ),
  'maximum-value?': 'number',
  'minimum-value?': 'number',
  'safe_balance?': type('number').describe(
    "The current safe balance in the user's base currency, if safe balance is activated on the account associated with the scenario. If safe balance is not activated, then null is returned.",
  ),
  'safe_balance_in_base_currency?': type('number').describe(
    "The current safe balance in the user's base currency, if safe balance is activated on the account associated with the scenario. If safe balance is not available, then null is returned.",
  ),
  'starting_balance?': type('number').describe('The starting balance of the scenario.'),
  'starting_balance_date?': type('string').describe('The date of the starting balance.'),
  'title?': type('string').describe('The title of the scenario.'),
  'type?': type("'no-interest' | 'savings' | 'debt'").describe('The type of the scenario.'),
  'updated_at?': type('string').describe('When the scenario was last updated.'),
})

export type Scenario = typeof ScenarioSchema.infer

export const InstitutionSchema = type({
  'created_at?': type('string').describe('When the institution was created.'),
  'currency_code?': type('string').describe('The currency code of the institution.'),
  'id?': type('number.integer').describe('The unique identifier of the institution.'),
  'title?': type('string').describe('The title of the institution.'),
  'updated_at?': type('string').describe('When the institution was last updated.'),
})

export type Institution = typeof InstitutionSchema.infer

export const TransactionAccountSchema = type({
  'created_at?': 'string',
  'currency_code?': type('string').describe(
    'The currency that the account is in. This is determined by the account that the transaction account belongs to.',
  ),
  'current_balance?': 'number',
  'current_balance_date?': 'string',
  'current_balance_exchange_rate?': type('number').describe(
    "The exchange rate between the transaction account's currency and the user's base currency, when different. If the currencies are the same, null is returned.",
  ),
  'current_balance_in_base_currency?': type('number').describe(
    "The current balance of the transaction account in the user's base currency.",
  ),
  'id?': 'number.integer',
  'institution?': InstitutionSchema,
  'name?': 'string',
  'number?': 'string',
  'safe_balance?': type('number').describe(
    'The current safe balance, if safe balance is activated and available for the transaction account. If safe balance is not available, then null is returned.',
  ),
  'safe_balance_in_base_currency?': type('number').describe(
    "The current safe balance in the user's base currency, if safe balance is activated and available for the transaction account. If safe balance is not available, then null is returned.",
  ),
  'starting_balance?': 'number',
  'starting_balance_date?': 'string',
  'type?': type(
    "'bank' | 'credits' | 'cash' | 'stocks' | 'mortgage' | 'loans' | 'vehicle' | 'property' | 'insurance' | 'other_asset' | 'other_liability'",
  ).describe('The type of the transaction account.'),
  'updated_at?': 'string',
})

export type TransactionAccount = typeof TransactionAccountSchema.infer

export const AccountSchema = type({
  'created_at?': type('string').describe('When the account was created.'),
  'currency_code?': type('string').describe('The currency code for the account.'),
  'current_balance?': type('number').describe('The current balance of the account.'),
  'current_balance_date?': type('string').describe('The date of the current balance.'),
  'current_balance_exchange_rate?': type('number').describe(
    "The exchange rate between the account's currency and the user's base currency, when different. If the currencies are the same, null is returned.",
  ),
  'current_balance_in_base_currency?': type('number').describe(
    "The current balance of the account in the user's base currency.",
  ),
  'id?': type('number.integer').describe('The unique identifier of the account.'),
  'is_net_worth?': type('boolean').describe('Whether the account is a net worth asset.'),
  'primary_scenario?': ScenarioSchema,
  'primary_transaction_account?': TransactionAccountSchema,
  'safe_balance?': type('number').describe(
    'The current safe balance, if safe balance is activated on the account. If safe balance is not activated, then null is returned.',
  ),
  'safe_balance_in_base_currency?': type('number').describe(
    "The current safe balance in the user's base currency, if safe balance is activated on the account. If safe balance is not activated, then null is returned.",
  ),
  'scenarios?': type(ScenarioSchema)
    .array()
    .describe('All scenarios that compose the account, including the primary.'),
  'title?': type('string').describe('The title of the account.'),
  'transaction_accounts?': type(TransactionAccountSchema)
    .array()
    .describe('All transaction accounts that compose the account, including the primary.'),
  'type?': type(
    "'bank' | 'credits' | 'cash' | 'stocks' | 'mortgage' | 'loans' | 'vehicle' | 'property' | 'insurance' | 'other_asset' | 'other_liability'",
  ).describe('The type of the account.'),
  'updated_at?': type('string').describe('When the account was last updated.'),
})

export type Account = typeof AccountSchema.infer

export const AttachmentSchema = type({
  'content_type?': type('string').describe('The content type of the attachment.'),
  'content_type_meta?': type({
    'description?': type('string').describe('The content type description of the attachment.'),
    'extension?': type('string').describe('The extension type of the attachment.'),
    'title?': type('string').describe('The content type title of the attachment.'),
  }),
  'created_at?': type('string').describe('When the attachment was created.'),
  'file_name?': type('string').describe('The file name of the attachment.'),
  'id?': type('number.integer').describe('The unique identifier of the attachment'),
  'original_url?': type('string').describe('The url of the attachment.'),
  'title?': type('string').describe(
    'The title of the attachment. If blank or not provided, the title will be derived from the file name.',
  ),
  'type?': type('string').describe('The type of attachment.'),
  'updated_at?': type('string').describe('When the attachment was last updated.'),
  'variants?': type({
    'large_url?': type('string').describe('The url of the large version of the attachment.'),
    'thumb_url?': type('string').describe('The url of the thumb version of the attachment.'),
  }),
})

export type Attachment = typeof AttachmentSchema.infer

export const PeriodSchema = type({
  'actual_amount?': type('number').describe('The sum of all actuals (transactions) in the period.'),
  'currency_code?': type('string').describe('The currency of the period.'),
  'current?': type('boolean').describe(
    "Whether this period is current, such that the current date (in the user's time zone) falls within the date range.",
  ),
  'end_date?': type('string').describe('The end date of the period.'),
  'forecast_amount?': type('number').describe(
    'The sum of all forecast sources (budget events) in the period, for comparison against the actual amount.',
  ),
  'over_budget?': type('boolean').describe('Whether the budget has been exceeded in the period.'),
  'over_by?': type('number').describe('How much the budget has been exceeded by in the period.'),
  'percentage_used?': type('number').describe(
    'The percentage of the budget that has been used in the period.',
  ),
  'refund_amount?': type('number').describe(
    'This attribute tracks the amount that has been refunded or deducted to the actual amount. When a category is set to "always expense", any credit transactions are treated as refunds and when set to "always income", any debit transactions are treated as deductions.',
  ),
  'start_date?': type('string').describe('The start date of the period.'),
  'under_budget?': type('boolean').describe(
    'Whether the budget has not been exceeded in the period.',
  ),
  'under_by?': type('number').describe('How much there is left in the budget for the period.'),
})

export type Period = typeof PeriodSchema.infer

export const BudgetAnalysisSchema = type({
  'average_actual_amount?': type('number').describe(
    'The average actual (transactions) amount across all periods.',
  ),
  'average_forecast_amount?': type('number').describe(
    'The average budgeted amount across all periods.',
  ),
  'currency_code?': type('string').describe('The currency of the budget analysis.'),
  'end_date?': type('string').describe('The end date of the budget analysis.'),
  'periods?': type(PeriodSchema)
    .array()
    .describe('The period analyses that this budget analysis comprises.'),
  'start_date?': type('string').describe('The start date of the budget analysis.'),
  'total_actual_amount?': type('number').describe(
    'The total actual (transactions) amount across all periods.',
  ),
  'total_forecast_amount?': type('number').describe(
    'The total budgeted amount across all periods.',
  ),
  'total_over_by?': type('number').describe(
    'The total amount the budget was exceeded across all periods.',
  ),
  'total_under_by?': type('number').describe(
    'The total amount the budget was under by across all periods.',
  ),
})

export type BudgetAnalysis = typeof BudgetAnalysisSchema.infer

export const CategorySchema = scope({
  CategorySchema: {
    'children?': ['CategorySchema[]', '@', "The category's child categories."],
    'colour?': ['string', '@', 'The colour for the category.'],
    'created_at?': ['string', '@', 'When the category was created.'],
    'id?': ['number.integer', '@', 'The unique identifier of the category.'],
    'is_bill?': [
      'boolean',
      '@',
      'Whether the category is a bill category. A bill category is when budgeted amounts are normally spent at once, instead of spread across a budgeting period. This category will be included in the bill reminder email when set to true.',
    ],
    'is_transfer?': [
      'boolean',
      '@',
      'Whether this category has been marked as a transfer category.',
    ],
    'parent_id?': [
      'number.integer',
      '@',
      'The unique identifier of the parent category of this category, or null if this category has no parent (i.e. is a top-level category)',
    ],
    'refund_behaviour?': [
      "'debits_are_deductions' | 'credits_are_refunds' | null",
      '@',
      "How the category's refunds or deductions should be reported on.",
    ],
    'roll_up?': [
      'boolean',
      '@',
      "Whether the category's budget is rolled up into its parent category, if a parent category is present.",
    ],
    'title?': ['string', '@', 'The title of the category.'],
    'updated_at?': ['string', '@', 'When the category was last updated.'],
  },
}).export().CategorySchema

export type Category = typeof CategorySchema.infer

export const BudgetAnalysisPackageSchema = type({
  'category?': CategorySchema,
  'expense?': BudgetAnalysisSchema,
  'income?': BudgetAnalysisSchema,
  'is_transfer?': type('boolean').describe(
    'Whether the expense budget analysis looks like a transfer to the income budget analysis, based on a number of heuristics.',
  ),
})

export type BudgetAnalysisPackage = typeof BudgetAnalysisPackageSchema.infer

export const CategoryRuleSchema = type({
  'category?': CategorySchema,
  'created_at?': type('string').describe('When the category rule was created.'),
  'id?': type('number.integer').describe('The unique identifier of the category rule.'),
  'payee_matches?': type('string').describe('The keyword/s to match the transactions payees.'),
  'updated_at?': type('string').describe('When the category rule was last updated.'),
})

export type CategoryRule = typeof CategoryRuleSchema.infer

export const CurrencySeparatorsSchema = type({
  'major?': type('string').describe('The separator used in the major unit.'),
  'minor?': type('string').describe('The seperator used for the minor unit.'),
})

export type CurrencySeparators = typeof CurrencySeparatorsSchema.infer

export const CurrencySchema = type({
  'id?': type('string').describe('The ISO 4217 or unofficial currency code.'),
  'minor_unit?': type('number.integer').describe(
    'The number of digits after the minor unit separator.',
  ),
  'name?': type('string').describe('The name of the currency.'),
  'separators?': CurrencySeparatorsSchema,
  'symbol?': type('string').describe('The symbol of the currency.'),
})

export type Currency = typeof CurrencySchema.infer

export const ErrorSchema = type({
  'error?': type('string').describe('A message describing the error that occurred.'),
})

export type Error = typeof ErrorSchema.infer

export const EventSchema = type({
  'amount?': type('number').describe('The amount of the event.'),
  'amount_in_base_currency?': type('number').describe(
    "The amount of the event in the user's base currency.",
  ),
  'category?': CategorySchema,
  'colour?': type('string').describe('The CSS hex-style colour of the event.'),
  'currency_code?': type('string').describe('The currency code of the event.'),
  'date?': type('string').describe('The date of the event.'),
  'id?': type('string').describe('The unique identifier of the event.'),
  'infinite_series?': type('boolean').describe(
    'Whether the event repeats and does not have an end date.',
  ),
  'note?': type('string').describe('The note of the event.'),
  'repeat_interval?': type('number.integer').describe(
    'The repeat interval of how often the event takes place.',
  ),
  'repeat_type?': type(
    "'once' | 'daily' | 'weekly' | 'fortnightly' | 'monthly' | 'yearly' | 'each weekday'",
  ).describe('The repeat type of the event.'),
  'scenario?': ScenarioSchema,
  'series_id?': type('number.integer').describe(
    'The unique identifier of the series that the event belongs to.',
  ),
  'series_start_id?': type('string').describe(
    "The unique identifier of the series followed by the series's start date.",
  ),
})

export type Event = typeof EventSchema.infer

export const SavedSearchSchema = type({
  'created_at?': type('string').describe('When the saved search was created.'),
  'id?': type('number.integer').describe('The unique identifier of the saved search.'),
  'title?': type('string').describe('The title of the saved search.'),
  'updated_at?': type('string').describe('When the saved search was last updated.'),
})

export type SavedSearch = typeof SavedSearchSchema.infer

export const TimeZoneSchema = type({
  'abbreviation?': type('string').describe('The abbreviation of the time zone.'),
  'formatted_name?': type('string').describe('The formatted name of the time zone.'),
  'formatted_offset?': type('string').describe('The formatted offset of the time zone.'),
  'identifier?': type('string').describe('The tz database name of the time zone.'),
  'name?': type('string').describe('The name of the time zone.'),
  'utc_offset?': type('number.integer').describe("The time zone's UTC offset in seconds."),
})

export type TimeZone = typeof TimeZoneSchema.infer

export const TransactionSchema = type({
  'amount?': 'number',
  'amount_in_base_currency?': type('number').describe(
    "The amount of the transaction in the user's base currency.",
  ),
  'category?': CategorySchema,
  'cheque_number?': 'string',
  'closing_balance?': type('number').describe(
    'The closing balance of the account at the transaction.',
  ),
  'created_at?': type('string').describe('When the transaction was created.'),
  'date?': type('string').describe('The date the transaction took place.'),
  'id?': type('number.integer').describe('The unique identifier of the transaction.'),
  'is_transfer?': type('boolean').describe('Whether the transaction is a transfer.'),
  'labels?': 'string[]',
  'memo?': 'string',
  'needs_review?': type('boolean').describe('Whether the transaction needs to be reviewed.'),
  'note?': 'string',
  'original_payee?': type('string').describe('The payee the transaction was created with.'),
  'payee?': type('string').describe('The payee/merchant of the transaction.'),
  'status?': type("'pending' | 'posted'").describe(
    'The status of the transaction. Pending transactions are temporary and may be superseded later by their posted counterparts, which are permanent.',
  ),
  'transaction_account?': TransactionAccountSchema,
  'type?': type("'debit' | 'credit'").describe('Whether the transaction is a debit or a credit'),
  'updated_at?': type('string').describe('When the transaction was last updated.'),
  'upload_source?': type('string').describe('Where the transaction came from.'),
})

export type Transaction = typeof TransactionSchema.infer

export const UserSchema = type({
  'always_show_base_currency?': type('boolean').describe(
    'Whether the user wants to see all accounts in their base currency instead of the native account currency.',
  ),
  'available_accounts?': type('number.integer').describe(
    "The user's total number of available accounts.",
  ),
  'available_budgets?': type('number.integer').describe(
    "The user's total number of available budgets.",
  ),
  'avatar_url?': type('string').describe("The URL to the user's avatar."),
  'base_currency_code?': type('string').describe("The user's base currency."),
  'beta_user?': type('boolean').describe('Whether the user has opted in to beta features.'),
  'created_at?': type('string').describe('When the user signed up.'),
  'email?': type('string').describe("The user's email address."),
  'forecast_defer_recalculate?': type('boolean').describe(
    "Whether the user's forecast recalculation should be deferred.",
  ),
  'forecast_end_date?': type('string').describe("The date that the user's forecast ends."),
  'forecast_last_accessed_at?': type('string').describe(
    "When the user's forecast was last accessed.",
  ),
  'forecast_last_updated_at?': type('string').describe(
    "When the user's forecast was last updated.",
  ),
  'forecast_needs_recalculate?': type('boolean').describe(
    "Whether the user's forecast needs to be recalculated.",
  ),
  'forecast_start_date?': type('string').describe("The date that the user's forecast starts."),
  'id?': type('number.integer').describe('The unique identifier of the user.'),
  'is_reviewing_transactions?': type('boolean').describe(
    'Whether the user wants to review new transactions, transfer transactions or categorisation.',
  ),
  'last_activity_at?': type('string').describe(
    'When the user last interacted with PocketSmith, via any application or the API.',
  ),
  'last_logged_in_at?': type('string').describe('When the user last logged into PocketSmith.'),
  'login?': type('string').describe("The user's username."),
  'name?': type('string').describe(
    'The full name of the user, although not all users will have a name set.',
  ),
  'time_zone?': type('string').describe("The user's time zone."),
  'updated_at?': type('string').describe('When the user was last updated.'),
  'using_multiple_currencies?': type('boolean').describe(
    'Whether the user has multiple currencies in use across their account.',
  ),
  'week_start_day?': type('number.integer').describe(
    'The day of the week the user wishes their calendars to start on. A number between 0 and 6, where 0 is Sunday and 6 is Saturday.',
  ),
})

export type User = typeof UserSchema.infer

export const EventIdParamsSchema = type('string')
export const ScenarioIdParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const UserIdParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})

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
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Bad Request',
}
export const _403Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Not Allowed',
}
export const _404Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Not Found',
}
export const _409Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Conflict',
}
export const _422Response = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Validation Error',
}

export const getAccountsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': AccountSchema['~standard'] },
})

export const putAccountsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'currency_code?': type('string').describe('A new currency code for the account.'),
      'is_net_worth?': type('boolean').describe('Whether the account is a net worth account.'),
      'title?': type('string').describe('A new title for the account.'),
      'type?': type(
        "'bank' | 'credits' | 'cash' | 'loans' | 'mortgage' | 'stocks' | 'vehicle' | 'property' | 'insurance' | 'other_asset' | 'other_liability'",
      ).describe('The type of the account.'),
    })['~standard'],
  },
  response: { '~standard': AccountSchema['~standard'] },
})

export const deleteAccountsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getAccountsIdTransactionsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'start_date?': 'string',
      'end_date?': 'string',
      'updated_since?': 'string',
      'uncategorised?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'type?': "'debit' | 'credit'",
      'needs_review?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(TransactionSchema).array()['~standard'] },
})

export const getAttachmentsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': AttachmentSchema['~standard'] },
})

export const putAttachmentsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'title?': type('string').describe(
        'The new title of the attachment. If the title is blank or not provided, the server will derive a title from the file name.',
      ),
    })['~standard'],
  },
  response: { '~standard': AttachmentSchema['~standard'] },
})

export const deleteAttachmentsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getCategoriesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CategorySchema['~standard'] },
})

export const putCategoriesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'colour?': type('string').describe('A new CSS-style hex colour for the category.'),
      'is_bill?': type('boolean').describe('Set the category as a bill category.'),
      'is_transfer?': type('boolean').describe('Set the category as a transfer category.'),
      'parent_id?': type('number.integer').describe(
        'The unique identifier of a parent category for the category, making this category a child of that category.',
      ),
      'refund_behaviour?': type("'debits_are_deductions' | 'credits_are_refunds' | null").describe(
        'Set the refund behaviour of the category.',
      ),
      'roll_up?': type('boolean').describe(
        'Set the category to be rolled up into its parent category.',
      ),
      'title?': type('string').describe('A new title for the category.'),
    })['~standard'],
  },
  response: { '~standard': CategorySchema['~standard'] },
})

export const deleteCategoriesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const postCategoriesIdCategoryRulesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'apply_to_all?': type('boolean').describe(
        'Apply the created category rule to all transactions.',
      ),
      'apply_to_uncategorised?': type('boolean').describe(
        'Apply the created category rule to all uncategorised transactions.',
      ),
      payee_matches: type('string').describe('The keyword/s to match the transaction payees.'),
      category_id: 'unknown',
    })['~standard'],
  },
  response: { '~standard': CategoryRuleSchema['~standard'] },
})

export const getCategoriesIdTransactionsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'start_date?': 'string',
      'end_date?': 'string',
      'updated_since?': 'string',
      'uncategorised?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'type?': "'debit' | 'credit'",
      'needs_review?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(TransactionSchema).array()['~standard'] },
})

export const getCurrenciesHandler = defineHandler({
  response: { '~standard': type(CurrencySchema).array()['~standard'] },
})

export const getCurrenciesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': CurrencySchema['~standard'] },
})

export const getEventsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': EventSchema['~standard'] },
})

export const putEventsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'amount?': type('number').describe(
        'The amount of the event. A positive amount is a credit, and a negative amount is a debit.',
      ),
      behaviour: type("'one' | 'forward' | 'all'").describe(
        'Whether the update applies only to this event, to all events within the series from this event or to all events within the series.',
      ),
      'note?': type('string').describe('A note for the event.'),
      'repeat_interval?': type('number.integer').describe('The repeat interval of the event.'),
      'repeat_type?': type(
        "'once' | 'daily' | 'weekly' | 'fortnightly' | 'monthly' | 'yearly' | 'each weekday'",
      ).describe('The repeat type of the event.'),
    })['~standard'],
  },
  response: { '~standard': EventSchema['~standard'] },
})

export const deleteEventsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ behaviour: "'one' | 'forward' | 'all'" })['~standard'] },
})

export const getInstitutionsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': InstitutionSchema['~standard'] },
})

export const putInstitutionsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'currency_code?': type('string').describe('A new currency code for the institution.'),
      'title?': type('string').describe('A new title for the institution.'),
    })['~standard'],
  },
  response: { '~standard': InstitutionSchema['~standard'] },
})

export const deleteInstitutionsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'merge_into_institution_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getInstitutionsIdAccountsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(AccountSchema).array()['~standard'] },
})

export const getMeHandler = defineHandler({ response: { '~standard': UserSchema['~standard'] } })

export const getScenariosIdEventsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ start_date: 'string', end_date: 'string' })['~standard'] },
  response: { '~standard': type(EventSchema).array()['~standard'] },
})

export const postScenariosIdEventsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      amount: type('number').describe(
        'The amount of the event. A positive amount is a credit, and a negative amount is a debit.',
      ),
      category_id: type('number.integer').describe(
        'The unique identifier of the category for the event.',
      ),
      date: type('string').describe('The starting date of the event.'),
      'note?': type('string').describe('A note for the event.'),
      'repeat_interval?': type('number.integer').describe('The repeat interval of the event.'),
      repeat_type: type(
        "'once' | 'daily' | 'weekly' | 'fortnightly' | 'monthly' | 'yearly' | 'each weekday'",
      ).describe('The repeat type of the event.'),
    })['~standard'],
  },
  response: { '~standard': EventSchema['~standard'] },
})

export const getTimeZonesHandler = defineHandler({
  response: { '~standard': type(TimeZoneSchema).array()['~standard'] },
})

export const getTransactionAccountsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': TransactionAccountSchema['~standard'] },
})

export const putTransactionAccountsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'institution_id?': type('number.integer').describe(
        'The unique identifier of a new institution for the transaction account.',
      ),
      'starting_balance?': type('number').describe(
        'The starting balance amount of the transaction account.',
      ),
      'starting_balance_date?': type('string').describe(
        'The starting balance date of the transaction account.',
      ),
    })['~standard'],
  },
  response: { '~standard': TransactionAccountSchema['~standard'] },
})

export const getTransactionAccountsIdTransactionsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'start_date?': 'string',
      'end_date?': 'string',
      'updated_since?': 'string',
      'uncategorised?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'type?': "'debit' | 'credit'",
      'needs_review?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(TransactionSchema).array()['~standard'] },
})

export const postTransactionAccountsIdTransactionsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      amount: type('number').describe(
        'The amount of the transaction. A positive amount is a credit, and a negative amount is a debit.',
      ),
      'category_id?': type('number.integer').describe(
        'The unique identifier of a category for the transaction.',
      ),
      'cheque_number?': type('string').describe('A cheque number for the transaction.'),
      date: type('string').describe('The date when the transaction occurred.'),
      'is_transfer?': type('boolean').describe(
        'Whether the transaction should be indicated as a transfer.',
      ),
      'labels?': type('string').describe('A set of comma-separated labels for the transaction.'),
      'memo?': type('string').describe('A memo for the transaction.'),
      'needs_review?': type('boolean').describe(
        'Whether the transaction needs to be reviewed or not.',
      ),
      'note?': type('string').describe('A note for the transaction.'),
      payee: type('string').describe('The payee/merchant of the transaction.'),
    })['~standard'],
  },
  response: { '~standard': TransactionSchema['~standard'] },
})

export const getTransactionsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': TransactionSchema['~standard'] },
})

export const putTransactionsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'amount?': type('number').describe('A new amount for the transaction.'),
      'category_id?': type('number.integer').describe(
        'The unique identifier of a new category for the transaction.',
      ),
      'cheque_number?': type('string').describe('A new cheque number for the transaction.'),
      'date?': type('string').describe('A new date for the transaction.'),
      'is_transfer?': type('boolean').describe('Whether the transaction is a transfer or not.'),
      'labels?': type('string').describe(
        'A new comma-separated set of labels for the transaction.',
      ),
      'memo?': type('string').describe('A new memo for the transaction.'),
      'needs_review?': type('boolean').describe(
        'Whether the transaction needs to be reviewed or not.',
      ),
      'note?': type('string').describe('A new note for the transaction.'),
      'payee?': type('string').describe('A new payee for the transaction.'),
    })['~standard'],
  },
  response: { '~standard': TransactionSchema['~standard'] },
})

export const deleteTransactionsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getTransactionsIdAttachmentsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(AttachmentSchema).array()['~standard'] },
})

export const postTransactionsIdAttachmentsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'attachment_id?': type('number.integer').describe('The unique identifier of the attachment.'),
    })['~standard'],
  },
  response: { '~standard': AttachmentSchema['~standard'] },
})

export const deleteTransactionsTransactionIdAttachmentsAttachmentIdHandler = defineHandler({
  param: {
    '~standard': type({
      transaction_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      attachment_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getUsersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': UserSchema['~standard'] },
})

export const putUsersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'always_show_base_currency?': type('boolean').describe(
        'Whether the user wishes to have all monetary values converted to their base currency.',
      ),
      'base_currency_code?': type('string').describe('A new base currency code for the user.'),
      'beta_user?': type('boolean').describe(
        'Whether the user is a beta user, and wishes to try out new features.',
      ),
      'email?': type('string').describe('A new email address for the user.'),
      'name?': type('string').describe('A new name for the user.'),
      'time_zone?': type('string').describe('A new time zone for the user.'),
      'week_start_day?': type('number.integer').describe(
        'The day of the week the user wishes their calendars to start on. A number between 0 and 6, where 0 is Sunday and 6 is Saturday.',
      ),
    })['~standard'],
  },
  response: { '~standard': UserSchema['~standard'] },
})

export const getUsersIdAccountsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(AccountSchema).array()['~standard'] },
})

export const putUsersIdAccountsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      accounts: type(AccountSchema)
        .array()
        .describe('List the account objects in their new display order.'),
    })['~standard'],
  },
  response: { '~standard': type(AccountSchema).array()['~standard'] },
})

export const postUsersIdAccountsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      currency_code: type('string').describe('A currency code for the account.'),
      institution_id: type('number.integer').describe(
        'The ID of the institution to create this account in.',
      ),
      title: type('string').describe('A title for the account.'),
      type: type(
        "'bank' | 'credits' | 'cash' | 'loans' | 'mortgage' | 'stocks' | 'vehicle' | 'property' | 'insurance' | 'other_asset' | 'other_liability'",
      ).describe('The type of the account.'),
    })['~standard'],
  },
  response: { '~standard': AccountSchema['~standard'] },
})

export const getUsersIdAttachmentsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'unassigned?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(AttachmentSchema).array()['~standard'] },
})

export const postUsersIdAttachmentsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'file_data?': type('string.base64').describe(
        'The base64-encoded contents of the source file. The supported file types are png, jpg, pdf, xls, xlsx, doc, docx.',
      ),
      'file_name?': type('string').describe('The file name of the attachment.'),
      'title?': type('string').describe(
        'The title of the attachment. If the title is blank or not provided, the title will derived from the file name.',
      ),
    })['~standard'],
  },
  response: { '~standard': AttachmentSchema['~standard'] },
})

export const getUsersIdBudgetHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'roll_up?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(BudgetAnalysisPackageSchema).array()['~standard'] },
})

export const getUsersIdBudgetSummaryHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      period: "'weeks' | 'months' | 'years' | 'event'",
      interval: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      start_date: 'string',
      end_date: 'string',
    })['~standard'],
  },
  response: { '~standard': type(BudgetAnalysisPackageSchema).array()['~standard'] },
})

export const getUsersIdCategoriesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(CategorySchema).array()['~standard'] },
})

export const postUsersIdCategoriesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'colour?': type('string').describe('A CSS-style hex colour for the category.'),
      'is_bill?': type('boolean').describe('Set the category as a bill category.'),
      'is_transfer?': type('boolean').describe('Set the category as a transfer category.'),
      'parent_id?': type('number.integer').describe(
        'The unique identifier of a category to be the parent of this category.',
      ),
      'refund_behaviour?': type("'debits_are_deductions' | 'credits_are_refunds' | null").describe(
        'Set the refund behaviour of the category.',
      ),
      'roll_up?': type('boolean').describe(
        'Set the category to be rolled up into its parent category.',
      ),
      title: type('string').describe('A title for the category.'),
    })['~standard'],
  },
  response: { '~standard': CategorySchema['~standard'] },
})

export const getUsersIdCategoryRulesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(CategoryRuleSchema).array()['~standard'] },
})

export const getUsersIdEventsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ start_date: 'string', end_date: 'string' })['~standard'] },
  response: { '~standard': type(EventSchema).array()['~standard'] },
})

export const deleteUsersIdForecastCacheHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getUsersIdInstitutionsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(InstitutionSchema).array()['~standard'] },
})

export const postUsersIdInstitutionsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      currency_code: type('string').describe('A currency code for the institution.'),
      title: type('string').describe('A title for the institution.'),
    })['~standard'],
  },
  response: { '~standard': InstitutionSchema['~standard'] },
})

export const getUsersIdLabelsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('string[]')['~standard'] },
})

export const getUsersIdSavedSearchesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(SavedSearchSchema).array()['~standard'] },
})

export const getUsersIdTransactionAccountsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(TransactionAccountSchema).array()['~standard'] },
})

export const getUsersIdTransactionsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'start_date?': 'string',
      'end_date?': 'string',
      'updated_since?': 'string',
      'uncategorised?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'type?': "'debit' | 'credit'",
      'needs_review?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(TransactionSchema).array()['~standard'] },
})

export const getUsersIdTrendAnalysisHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      period: "'weeks' | 'months' | 'years' | 'event'",
      interval: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      start_date: 'string',
      end_date: 'string',
      categories: 'string',
      scenarios: 'string',
    })['~standard'],
  },
  response: { '~standard': type(BudgetAnalysisPackageSchema).array()['~standard'] },
})
