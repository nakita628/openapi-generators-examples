import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ScenarioSchema = Type.Object(
  {
    achieve_date: Type.Optional(
      Type.String({ description: 'For goals, the date that they should be achieved by.' }),
    ),
    closing_balance: Type.Optional(
      Type.Number({ description: 'The closing balance of the scenario.', examples: [5431.2] }),
    ),
    closing_balance_date: Type.Optional(
      Type.String({ description: 'The date of the closing balance.', examples: ['2018-02-27'] }),
    ),
    created_at: Type.Optional(
      Type.String({
        description: 'When the scenario was created.',
        examples: ['2015-04-21T22:42:22Z'],
      }),
    ),
    current_balance: Type.Optional(
      Type.Number({ description: 'The current balance of the scenario.', examples: [5431.2] }),
    ),
    current_balance_date: Type.Optional(
      Type.String({ description: 'The date of the current balance.', examples: ['2018-02-27'] }),
    ),
    current_balance_exchange_rate: Type.Optional(
      Type.Number({
        description:
          "The exchange rate between the scenario's currency and the user's base currency, when different. If the currencies are the same, null is returned.",
        examples: [1.5],
      }),
    ),
    current_balance_in_base_currency: Type.Optional(
      Type.Number({
        description: "The current balance of the scenario in the user's base currency.",
        examples: [8146.8],
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'A short description of what the scenario is modelling.' }),
    ),
    id: Type.Optional(
      Type.Integer({ description: 'The unique identifier of the scenario.', examples: [42] }),
    ),
    interest_rate: Type.Optional(
      Type.Number({
        description:
          'The amount of interest to apply to the balance. Will apply periodically depending on what `interest_rate_repeat_id` is set to.',
        examples: [2.4],
      }),
    ),
    interest_rate_repeat_id: Type.Optional(
      Type.Integer({
        description:
          'A number representing how often the interest should be applied. 0 is used for no interest, 2 is weekly, 3 is fortnightly, 4 is monthly, 5 is yearly and 7 for quarterly.',
        examples: [4],
      }),
    ),
    'maximum-value': Type.Optional(Type.Number({ examples: [42] })),
    'minimum-value': Type.Optional(Type.Number({ examples: [4000] })),
    safe_balance: Type.Optional(
      Type.Number({
        description:
          "The current safe balance in the user's base currency, if safe balance is activated on the account associated with the scenario. If safe balance is not activated, then null is returned.",
        examples: [5431.2],
      }),
    ),
    safe_balance_in_base_currency: Type.Optional(
      Type.Number({
        description:
          "The current safe balance in the user's base currency, if safe balance is activated on the account associated with the scenario. If safe balance is not available, then null is returned.",
        examples: [8146.8],
      }),
    ),
    starting_balance: Type.Optional(
      Type.Number({ description: 'The starting balance of the scenario.', examples: [2450] }),
    ),
    starting_balance_date: Type.Optional(
      Type.String({ description: 'The date of the starting balance.', examples: ['2018-02-27'] }),
    ),
    title: Type.Optional(
      Type.String({ description: 'The title of the scenario.', examples: ['Wedding'] }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('no-interest'), Type.Literal('savings'), Type.Literal('debt')], {
        description: 'The type of the scenario.',
        examples: ['no-interest'],
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'When the scenario was last updated.',
        examples: ['2015-04-21T22:42:22Z'],
      }),
    ),
  },
  { ref: 'Scenario' },
)

export type Scenario = Static<typeof ScenarioSchema>

export const InstitutionSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        description: 'When the institution was created.',
        examples: ['2015-04-21T22:42:22Z'],
      }),
    ),
    currency_code: Type.Optional(
      Type.String({ description: 'The currency code of the institution.', examples: ['NZD'] }),
    ),
    id: Type.Optional(
      Type.Integer({ description: 'The unique identifier of the institution.', examples: [57] }),
    ),
    title: Type.Optional(
      Type.String({ description: 'The title of the institution.', examples: ['Bank of Foo'] }),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'When the institution was last updated.',
        examples: ['2015-04-21T22:42:22Z'],
      }),
    ),
  },
  { ref: 'Institution' },
)

export type Institution = Static<typeof InstitutionSchema>

export const TransactionAccountSchema = Type.Object(
  {
    created_at: Type.Optional(Type.String({ examples: ['2015-03-17T02:42:10Z'] })),
    currency_code: Type.Optional(
      Type.String({
        description:
          'The currency that the account is in. This is determined by the account that the transaction account belongs to.',
        examples: ['NZD'],
      }),
    ),
    current_balance: Type.Optional(Type.Number({ examples: [2694.39] })),
    current_balance_date: Type.Optional(Type.String({ examples: ['2015-07-03'] })),
    current_balance_exchange_rate: Type.Optional(
      Type.Number({
        description:
          "The exchange rate between the transaction account's currency and the user's base currency, when different. If the currencies are the same, null is returned.",
        examples: [1.5],
      }),
    ),
    current_balance_in_base_currency: Type.Optional(
      Type.Number({
        description: "The current balance of the transaction account in the user's base currency.",
        examples: [4041.59],
      }),
    ),
    id: Type.Optional(Type.Integer({ examples: [96027] })),
    institution: Type.Optional(InstitutionSchema),
    name: Type.Optional(Type.String({ examples: ['Sample Credit'] })),
    number: Type.Optional(Type.String({ examples: ['ASBCRD44554'] })),
    safe_balance: Type.Optional(
      Type.Number({
        description:
          'The current safe balance, if safe balance is activated and available for the transaction account. If safe balance is not available, then null is returned.',
        examples: [2694.39],
      }),
    ),
    safe_balance_in_base_currency: Type.Optional(
      Type.Number({
        description:
          "The current safe balance in the user's base currency, if safe balance is activated and available for the transaction account. If safe balance is not available, then null is returned.",
        examples: [4041.59],
      }),
    ),
    starting_balance: Type.Optional(Type.Number({ examples: [3547.45] })),
    starting_balance_date: Type.Optional(Type.String({ examples: ['2015-03-15'] })),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('bank'),
          Type.Literal('credits'),
          Type.Literal('cash'),
          Type.Literal('stocks'),
          Type.Literal('mortgage'),
          Type.Literal('loans'),
          Type.Literal('vehicle'),
          Type.Literal('property'),
          Type.Literal('insurance'),
          Type.Literal('other_asset'),
          Type.Literal('other_liability'),
        ],
        { description: 'The type of the transaction account.', examples: ['bank'] },
      ),
    ),
    updated_at: Type.Optional(Type.String({ examples: ['2015-07-02T22:14:49Z'] })),
  },
  { ref: 'TransactionAccount' },
)

export type TransactionAccount = Static<typeof TransactionAccountSchema>

export const AccountSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({ description: 'When the account was created.', examples: ['2018-02-27'] }),
    ),
    currency_code: Type.Optional(
      Type.String({ description: 'The currency code for the account.', examples: ['NZD'] }),
    ),
    current_balance: Type.Optional(
      Type.Number({ description: 'The current balance of the account.', examples: [2694.39] }),
    ),
    current_balance_date: Type.Optional(
      Type.String({ description: 'The date of the current balance.', examples: ['2018-02-27'] }),
    ),
    current_balance_exchange_rate: Type.Optional(
      Type.Number({
        description:
          "The exchange rate between the account's currency and the user's base currency, when different. If the currencies are the same, null is returned.",
        examples: [1.5],
      }),
    ),
    current_balance_in_base_currency: Type.Optional(
      Type.Number({
        description: "The current balance of the account in the user's base currency.",
        examples: [4041.59],
      }),
    ),
    id: Type.Optional(
      Type.Integer({ description: 'The unique identifier of the account.', examples: [42] }),
    ),
    is_net_worth: Type.Optional(
      Type.Boolean({ description: 'Whether the account is a net worth asset.', examples: [false] }),
    ),
    primary_scenario: Type.Optional(ScenarioSchema),
    primary_transaction_account: Type.Optional(TransactionAccountSchema),
    safe_balance: Type.Optional(
      Type.Number({
        description:
          'The current safe balance, if safe balance is activated on the account. If safe balance is not activated, then null is returned.',
        examples: [2694.39],
      }),
    ),
    safe_balance_in_base_currency: Type.Optional(
      Type.Number({
        description:
          "The current safe balance in the user's base currency, if safe balance is activated on the account. If safe balance is not activated, then null is returned.",
        examples: [4041.59],
      }),
    ),
    scenarios: Type.Optional(
      Type.Array(ScenarioSchema, {
        description: 'All scenarios that compose the account, including the primary.',
      }),
    ),
    title: Type.Optional(
      Type.String({ description: 'The title of the account.', examples: ['Bank of Foo'] }),
    ),
    transaction_accounts: Type.Optional(
      Type.Array(TransactionAccountSchema, {
        description: 'All transaction accounts that compose the account, including the primary.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('bank'),
          Type.Literal('credits'),
          Type.Literal('cash'),
          Type.Literal('stocks'),
          Type.Literal('mortgage'),
          Type.Literal('loans'),
          Type.Literal('vehicle'),
          Type.Literal('property'),
          Type.Literal('insurance'),
          Type.Literal('other_asset'),
          Type.Literal('other_liability'),
        ],
        { description: 'The type of the account.', examples: ['bank'] },
      ),
    ),
    updated_at: Type.Optional(
      Type.String({ description: 'When the account was last updated.', examples: ['2018-02-27'] }),
    ),
  },
  { ref: 'Account' },
)

export type Account = Static<typeof AccountSchema>

export const AttachmentSchema = Type.Object(
  {
    content_type: Type.Optional(
      Type.String({ description: 'The content type of the attachment.', examples: ['image/png'] }),
    ),
    content_type_meta: Type.Optional(
      Type.Object({
        description: Type.Optional(
          Type.String({
            description: 'The content type description of the attachment.',
            examples: ['PNG image'],
          }),
        ),
        extension: Type.Optional(
          Type.String({ description: 'The extension type of the attachment.', examples: ['png'] }),
        ),
        title: Type.Optional(
          Type.String({
            description: 'The content type title of the attachment.',
            examples: ['PNG'],
          }),
        ),
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        description: 'When the attachment was created.',
        examples: ['2015-08-16T02:17:02Z'],
      }),
    ),
    file_name: Type.Optional(
      Type.String({ description: 'The file name of the attachment.', examples: ['taxi.png'] }),
    ),
    id: Type.Optional(
      Type.Integer({ description: 'The unique identifier of the attachment', examples: [42] }),
    ),
    original_url: Type.Optional(
      Type.String({
        description: 'The url of the attachment.',
        examples: ['https://image.com/image.png'],
      }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'The title of the attachment. If blank or not provided, the title will be derived from the file name.',
        examples: ['Invoice for taxi'],
      }),
    ),
    type: Type.Optional(
      Type.String({ description: 'The type of attachment.', examples: ['image'] }),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'When the attachment was last updated.',
        examples: ['2015-08-16T02:17:02Z'],
      }),
    ),
    variants: Type.Optional(
      Type.Object({
        large_url: Type.Optional(
          Type.String({
            description: 'The url of the large version of the attachment.',
            examples: ['https://image.com/image.png'],
          }),
        ),
        thumb_url: Type.Optional(
          Type.String({
            description: 'The url of the thumb version of the attachment.',
            examples: ['https://image.com/image.png'],
          }),
        ),
      }),
    ),
  },
  { ref: 'Attachment' },
)

export type Attachment = Static<typeof AttachmentSchema>

export const PeriodSchema = Type.Object(
  {
    actual_amount: Type.Optional(
      Type.Number({
        description: 'The sum of all actuals (transactions) in the period.',
        examples: [-42.3],
      }),
    ),
    currency_code: Type.Optional(
      Type.String({ description: 'The currency of the period.', examples: ['nzd'] }),
    ),
    current: Type.Optional(
      Type.Boolean({
        description:
          "Whether this period is current, such that the current date (in the user's time zone) falls within the date range.",
        examples: [true],
      }),
    ),
    end_date: Type.Optional(
      Type.String({ description: 'The end date of the period.', examples: ['2016-11-30'] }),
    ),
    forecast_amount: Type.Optional(
      Type.Number({
        description:
          'The sum of all forecast sources (budget events) in the period, for comparison against the actual amount.',
        examples: [-60],
      }),
    ),
    over_budget: Type.Optional(
      Type.Boolean({
        description: 'Whether the budget has been exceeded in the period.',
        examples: [false],
      }),
    ),
    over_by: Type.Optional(
      Type.Number({
        description: 'How much the budget has been exceeded by in the period.',
        examples: [0],
      }),
    ),
    percentage_used: Type.Optional(
      Type.Number({
        description: 'The percentage of the budget that has been used in the period.',
        examples: [70.5],
      }),
    ),
    refund_amount: Type.Optional(
      Type.Number({
        description:
          'This attribute tracks the amount that has been refunded or deducted to the actual amount. When a category is set to "always expense", any credit transactions are treated as refunds and when set to "always income", any debit transactions are treated as deductions.',
        examples: [5.6],
      }),
    ),
    start_date: Type.Optional(
      Type.String({ description: 'The start date of the period.', examples: ['2016-11-01'] }),
    ),
    under_budget: Type.Optional(
      Type.Boolean({
        description: 'Whether the budget has not been exceeded in the period.',
        examples: [true],
      }),
    ),
    under_by: Type.Optional(
      Type.Number({
        description: 'How much there is left in the budget for the period.',
        examples: [17.7],
      }),
    ),
  },
  { ref: 'Period' },
)

export type Period = Static<typeof PeriodSchema>

export const BudgetAnalysisSchema = Type.Object(
  {
    average_actual_amount: Type.Optional(
      Type.Number({
        description: 'The average actual (transactions) amount across all periods.',
        examples: [-42.3],
      }),
    ),
    average_forecast_amount: Type.Optional(
      Type.Number({
        description: 'The average budgeted amount across all periods.',
        examples: [-60],
      }),
    ),
    currency_code: Type.Optional(
      Type.String({ description: 'The currency of the budget analysis.', examples: ['nzd'] }),
    ),
    end_date: Type.Optional(
      Type.String({
        description: 'The end date of the budget analysis.',
        examples: ['2016-11-30'],
      }),
    ),
    periods: Type.Optional(
      Type.Array(PeriodSchema, {
        description: 'The period analyses that this budget analysis comprises.',
      }),
    ),
    start_date: Type.Optional(
      Type.String({
        description: 'The start date of the budget analysis.',
        examples: ['2016-11-01'],
      }),
    ),
    total_actual_amount: Type.Optional(
      Type.Number({
        description: 'The total actual (transactions) amount across all periods.',
        examples: [-42.3],
      }),
    ),
    total_forecast_amount: Type.Optional(
      Type.Number({
        description: 'The total budgeted amount across all periods.',
        examples: [-60],
      }),
    ),
    total_over_by: Type.Optional(
      Type.Number({
        description: 'The total amount the budget was exceeded across all periods.',
        examples: [0],
      }),
    ),
    total_under_by: Type.Optional(
      Type.Number({
        description: 'The total amount the budget was under by across all periods.',
        examples: [17.7],
      }),
    ),
  },
  { ref: 'BudgetAnalysis' },
)

export type BudgetAnalysis = Static<typeof BudgetAnalysisSchema>

export const CategorySchema = Type.Cyclic(
  {
    CategorySchema: Type.Object({
      children: Type.Optional(
        Type.Array(Type.Ref('CategorySchema'), { description: "The category's child categories." }),
      ),
      colour: Type.Optional(
        Type.String({ description: 'The colour for the category.', examples: ['#00ff00'] }),
      ),
      created_at: Type.Optional(
        Type.String({
          description: 'When the category was created.',
          examples: ['2015-08-16T02:17:02Z'],
        }),
      ),
      id: Type.Optional(
        Type.Integer({
          description: 'The unique identifier of the category.',
          examples: [1438154],
        }),
      ),
      is_bill: Type.Optional(
        Type.Boolean({
          description:
            'Whether the category is a bill category. A bill category is when budgeted amounts are normally spent at once, instead of spread across a budgeting period. This category will be included in the bill reminder email when set to true.',
          examples: [true],
        }),
      ),
      is_transfer: Type.Optional(
        Type.Boolean({
          description: 'Whether this category has been marked as a transfer category.',
          examples: [false],
        }),
      ),
      parent_id: Type.Optional(
        Type.Integer({
          description:
            'The unique identifier of the parent category of this category, or null if this category has no parent (i.e. is a top-level category)',
          examples: [42],
        }),
      ),
      refund_behaviour: Type.Optional(
        Type.Union([
          Type.Union([Type.Literal('debits_are_deductions'), Type.Literal('credits_are_refunds')], {
            description: "How the category's refunds or deductions should be reported on.",
            examples: ['credits_are_refunds'],
          }),
          Type.Null(),
        ]),
      ),
      roll_up: Type.Optional(
        Type.Boolean({
          description:
            "Whether the category's budget is rolled up into its parent category, if a parent category is present.",
          examples: [false],
        }),
      ),
      title: Type.Optional(
        Type.String({ description: 'The title of the category.', examples: ['Beer'] }),
      ),
      updated_at: Type.Optional(
        Type.String({
          description: 'When the category was last updated.',
          examples: ['2015-08-16T02:17:02Z'],
        }),
      ),
    }),
  },
  'CategorySchema',
  { ref: 'Category' },
)

export type Category = Static<typeof CategorySchema>

export const BudgetAnalysisPackageSchema = Type.Object(
  {
    category: Type.Optional(CategorySchema),
    expense: Type.Optional(BudgetAnalysisSchema),
    income: Type.Optional(BudgetAnalysisSchema),
    is_transfer: Type.Optional(
      Type.Boolean({
        description:
          'Whether the expense budget analysis looks like a transfer to the income budget analysis, based on a number of heuristics.',
        examples: [false],
      }),
    ),
  },
  { ref: 'BudgetAnalysisPackage' },
)

export type BudgetAnalysisPackage = Static<typeof BudgetAnalysisPackageSchema>

export const CategoryRuleSchema = Type.Object(
  {
    category: Type.Optional(CategorySchema),
    created_at: Type.Optional(
      Type.String({
        description: 'When the category rule was created.',
        examples: ['2019-07-09T10:06:02Z'],
      }),
    ),
    id: Type.Optional(
      Type.Integer({
        description: 'The unique identifier of the category rule.',
        examples: [1438154],
      }),
    ),
    payee_matches: Type.Optional(
      Type.String({
        description: 'The keyword/s to match the transactions payees.',
        examples: ['Countdown'],
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'When the category rule was last updated.',
        examples: ['2019-07-09T10:06:02Z'],
      }),
    ),
  },
  { ref: 'CategoryRule' },
)

export type CategoryRule = Static<typeof CategoryRuleSchema>

export const CurrencySeparatorsSchema = Type.Object(
  {
    major: Type.Optional(
      Type.String({ description: 'The separator used in the major unit.', examples: [','] }),
    ),
    minor: Type.Optional(
      Type.String({ description: 'The seperator used for the minor unit.', examples: ['.'] }),
    ),
  },
  { ref: 'CurrencySeparators' },
)

export type CurrencySeparators = Static<typeof CurrencySeparatorsSchema>

export const CurrencySchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'The ISO 4217 or unofficial currency code.', examples: ['nzd'] }),
    ),
    minor_unit: Type.Optional(
      Type.Integer({
        description: 'The number of digits after the minor unit separator.',
        examples: [2],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the currency.', examples: ['New Zealand Dollar'] }),
    ),
    separators: Type.Optional(CurrencySeparatorsSchema),
    symbol: Type.Optional(
      Type.String({ description: 'The symbol of the currency.', examples: ['$'] }),
    ),
  },
  { ref: 'Currency' },
)

export type Currency = Static<typeof CurrencySchema>

export const ErrorSchema = Type.Object(
  {
    error: Type.Optional(
      Type.String({
        description: 'A message describing the error that occurred.',
        examples: ['A message describing the error that occurred.'],
      }),
    ),
  },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const EventSchema = Type.Object(
  {
    amount: Type.Optional(
      Type.Number({ description: 'The amount of the event.', examples: [250.5] }),
    ),
    amount_in_base_currency: Type.Optional(
      Type.Number({
        description: "The amount of the event in the user's base currency.",
        examples: [375.75],
      }),
    ),
    category: Type.Optional(CategorySchema),
    colour: Type.Optional(
      Type.String({ description: 'The CSS hex-style colour of the event.', examples: ['#F63737'] }),
    ),
    currency_code: Type.Optional(
      Type.String({ description: 'The currency code of the event.', examples: ['nzd'] }),
    ),
    date: Type.Optional(
      Type.String({ description: 'The date of the event.', examples: ['2020-10-27'] }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the event.',
        examples: ['42-1601942400'],
      }),
    ),
    infinite_series: Type.Optional(
      Type.Boolean({
        description: 'Whether the event repeats and does not have an end date.',
        examples: [true],
      }),
    ),
    note: Type.Optional(
      Type.String({
        description: 'The note of the event.',
        examples: ['Buy more beer every Friday from the local brewery.'],
      }),
    ),
    repeat_interval: Type.Optional(
      Type.Integer({
        description: 'The repeat interval of how often the event takes place.',
        examples: [1],
      }),
    ),
    repeat_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('once'),
          Type.Literal('daily'),
          Type.Literal('weekly'),
          Type.Literal('fortnightly'),
          Type.Literal('monthly'),
          Type.Literal('yearly'),
          Type.Literal('each weekday'),
        ],
        { description: 'The repeat type of the event.', examples: ['weekly'] },
      ),
    ),
    scenario: Type.Optional(ScenarioSchema),
    series_id: Type.Optional(
      Type.Integer({
        description: 'The unique identifier of the series that the event belongs to.',
        examples: [42],
      }),
    ),
    series_start_id: Type.Optional(
      Type.String({
        description: "The unique identifier of the series followed by the series's start date.",
        examples: ['42-1593993600'],
      }),
    ),
  },
  { ref: 'Event' },
)

export type Event = Static<typeof EventSchema>

export const SavedSearchSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        description: 'When the saved search was created.',
        examples: ['2015-08-16T02:17:02Z'],
      }),
    ),
    id: Type.Optional(
      Type.Integer({ description: 'The unique identifier of the saved search.', examples: [42] }),
    ),
    title: Type.Optional(
      Type.String({ description: 'The title of the saved search.', examples: ['Craft beer'] }),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'When the saved search was last updated.',
        examples: ['2015-08-16T02:17:02Z'],
      }),
    ),
  },
  { ref: 'SavedSearch' },
)

export type SavedSearch = Static<typeof SavedSearchSchema>

export const TimeZoneSchema = Type.Object(
  {
    abbreviation: Type.Optional(
      Type.String({ description: 'The abbreviation of the time zone.', examples: ['NZDT'] }),
    ),
    formatted_name: Type.Optional(
      Type.String({
        description: 'The formatted name of the time zone.',
        examples: ['(GMT+13:00) Auckland'],
      }),
    ),
    formatted_offset: Type.Optional(
      Type.String({ description: 'The formatted offset of the time zone.', examples: ['+13:00'] }),
    ),
    identifier: Type.Optional(
      Type.String({
        description: 'The tz database name of the time zone.',
        examples: ['Pacific/Auckland'],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the time zone.', examples: ['Auckland'] }),
    ),
    utc_offset: Type.Optional(
      Type.Integer({ description: "The time zone's UTC offset in seconds.", examples: [46800] }),
    ),
  },
  { ref: 'TimeZone' },
)

export type TimeZone = Static<typeof TimeZoneSchema>

export const TransactionSchema = Type.Object(
  {
    amount: Type.Optional(Type.Number({ examples: [34.6] })),
    amount_in_base_currency: Type.Optional(
      Type.Number({
        description: "The amount of the transaction in the user's base currency.",
        examples: [51.9],
      }),
    ),
    category: Type.Optional(CategorySchema),
    cheque_number: Type.Optional(Type.String({ examples: ['503113643691'] })),
    closing_balance: Type.Optional(
      Type.Number({
        description: 'The closing balance of the account at the transaction.',
        examples: [4312.32],
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        description: 'When the transaction was created.',
        examples: ['2018-02-27T22:42:22Z'],
      }),
    ),
    date: Type.Optional(
      Type.String({
        description: 'The date the transaction took place.',
        examples: ['2018-02-27'],
      }),
    ),
    id: Type.Optional(
      Type.Integer({ description: 'The unique identifier of the transaction.', examples: [42] }),
    ),
    is_transfer: Type.Optional(
      Type.Boolean({ description: 'Whether the transaction is a transfer.', examples: [false] }),
    ),
    labels: Type.Optional(Type.Array(Type.String(), { examples: [['foo', 'bar', 'baz']] })),
    memo: Type.Optional(Type.String({ examples: ['An example memo'] })),
    needs_review: Type.Optional(
      Type.Boolean({
        description: 'Whether the transaction needs to be reviewed.',
        examples: [true],
      }),
    ),
    note: Type.Optional(Type.String({ examples: ['I spent way too much on cheese here'] })),
    original_payee: Type.Optional(
      Type.String({
        description: 'The payee the transaction was created with.',
        examples: ['CARD4083ST MARTINS NEW WORLD CHRISTCHURCH'],
      }),
    ),
    payee: Type.Optional(
      Type.String({
        description: 'The payee/merchant of the transaction.',
        examples: ['St Martins New World'],
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('pending'), Type.Literal('posted')], {
        description:
          'The status of the transaction. Pending transactions are temporary and may be superseded later by their posted counterparts, which are permanent.',
      }),
    ),
    transaction_account: Type.Optional(TransactionAccountSchema),
    type: Type.Optional(
      Type.Union([Type.Literal('debit'), Type.Literal('credit')], {
        description: 'Whether the transaction is a debit or a credit',
        examples: ['credit'],
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'When the transaction was last updated.',
        examples: ['2018-02-27T22:42:22Z'],
      }),
    ),
    upload_source: Type.Optional(
      Type.String({ description: 'Where the transaction came from.', examples: ['file'] }),
    ),
  },
  { ref: 'Transaction' },
)

export type Transaction = Static<typeof TransactionSchema>

export const UserSchema = Type.Object(
  {
    always_show_base_currency: Type.Optional(
      Type.Boolean({
        description:
          'Whether the user wants to see all accounts in their base currency instead of the native account currency.',
        examples: [false],
      }),
    ),
    available_accounts: Type.Optional(
      Type.Integer({
        description: "The user's total number of available accounts.",
        examples: [3],
      }),
    ),
    available_budgets: Type.Optional(
      Type.Integer({ description: "The user's total number of available budgets.", examples: [3] }),
    ),
    avatar_url: Type.Optional(
      Type.String({
        description: "The URL to the user's avatar.",
        examples: ['https://image.com/image.png'],
      }),
    ),
    base_currency_code: Type.Optional(
      Type.String({ description: "The user's base currency.", examples: ['NZD'] }),
    ),
    beta_user: Type.Optional(
      Type.Boolean({
        description: 'Whether the user has opted in to beta features.',
        examples: [true],
      }),
    ),
    created_at: Type.Optional(
      Type.String({ description: 'When the user signed up.', examples: ['2015-07-02T22:14:49Z'] }),
    ),
    email: Type.Optional(
      Type.String({ description: "The user's email address.", examples: ['user69@sample.com'] }),
    ),
    forecast_defer_recalculate: Type.Optional(
      Type.Boolean({
        description: "Whether the user's forecast recalculation should be deferred.",
        examples: [false],
      }),
    ),
    forecast_end_date: Type.Optional(
      Type.String({
        description: "The date that the user's forecast ends.",
        examples: ['2015-07-15'],
      }),
    ),
    forecast_last_accessed_at: Type.Optional(
      Type.String({
        description: "When the user's forecast was last accessed.",
        examples: ['2015-07-02T22:14:49Z'],
      }),
    ),
    forecast_last_updated_at: Type.Optional(
      Type.String({
        description: "When the user's forecast was last updated.",
        examples: ['2015-07-02T22:14:49Z'],
      }),
    ),
    forecast_needs_recalculate: Type.Optional(
      Type.Boolean({
        description: "Whether the user's forecast needs to be recalculated.",
        examples: [true],
      }),
    ),
    forecast_start_date: Type.Optional(
      Type.String({
        description: "The date that the user's forecast starts.",
        examples: ['2015-07-01'],
      }),
    ),
    id: Type.Optional(
      Type.Integer({ description: 'The unique identifier of the user.', examples: [42] }),
    ),
    is_reviewing_transactions: Type.Optional(
      Type.Boolean({
        description:
          'Whether the user wants to review new transactions, transfer transactions or categorisation.',
        examples: [true],
      }),
    ),
    last_activity_at: Type.Optional(
      Type.String({
        description:
          'When the user last interacted with PocketSmith, via any application or the API.',
        examples: ['2015-07-02T22:14:49Z'],
      }),
    ),
    last_logged_in_at: Type.Optional(
      Type.String({
        description: 'When the user last logged into PocketSmith.',
        examples: ['2015-07-02T22:14:49Z'],
      }),
    ),
    login: Type.Optional(
      Type.String({ description: "The user's username.", examples: ['sampleuser69'] }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The full name of the user, although not all users will have a name set.',
        examples: ['Foo Barrington'],
      }),
    ),
    time_zone: Type.Optional(
      Type.String({ description: "The user's time zone.", examples: ['Auckland'] }),
    ),
    updated_at: Type.Optional(
      Type.String({
        description: 'When the user was last updated.',
        examples: ['2015-07-02T22:14:49Z'],
      }),
    ),
    using_multiple_currencies: Type.Optional(
      Type.Boolean({
        description: 'Whether the user has multiple currencies in use across their account.',
        examples: [true],
      }),
    ),
    week_start_day: Type.Optional(
      Type.Integer({
        description:
          'The day of the week the user wishes their calendars to start on. A number between 0 and 6, where 0 is Sunday and 6 is Saturday.',
        examples: [1],
      }),
    ),
  },
  { ref: 'User' },
)

export type User = Static<typeof UserSchema>

export const EventIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ScenarioIdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const UserIdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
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
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
  description: 'Bad Request',
}
export const _403Response = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
  description: 'Not Allowed',
}
export const _404Response = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
  description: 'Not Found',
}
export const _409Response = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
  description: 'Conflict',
}
export const _422Response = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
  description: 'Validation Error',
}
