import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AccountResponseSchema,
  AccountsResponseSchema,
  BudgetDetailResponseSchema,
  BudgetSettingsResponseSchema,
  BudgetSummaryResponseSchema,
  BulkResponseSchema,
  BulkTransactionsSchema,
  CategoriesResponseSchema,
  CategoryResponseSchema,
  ErrorResponseSchema,
  HybridTransactionsResponseSchema,
  MonthDetailResponseSchema,
  MonthSummariesResponseSchema,
  PatchMonthCategoryWrapperSchema,
  PatchTransactionsWrapperSchema,
  PayeeLocationResponseSchema,
  PayeeLocationsResponseSchema,
  PayeeResponseSchema,
  PayeesResponseSchema,
  PostAccountWrapperSchema,
  PostTransactionsWrapperSchema,
  PutTransactionWrapperSchema,
  SaveCategoryResponseSchema,
  SaveTransactionsResponseSchema,
  ScheduledTransactionResponseSchema,
  ScheduledTransactionsResponseSchema,
  TransactionResponseSchema,
  TransactionsImportResponseSchema,
  TransactionsResponseSchema,
} from '../components'

export const budgetsHandler = new Hono()
  .get(
    '/budgets',
    describeRoute({
      description: 'Returns budgets list with summary information',
      operationId: 'getBudgets',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BudgetSummaryResponseSchema) } },
          description: 'The list of budgets',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'No budgets were found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'An error occurred',
        },
      },
      summary: 'List budgets',
      tags: ['Budgets'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          include_accounts: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id',
    describeRoute({
      description:
        'Returns a single budget with all related entities.  This resource is effectively a full budget export.',
      operationId: 'getBudgetById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BudgetDetailResponseSchema) } },
          description: 'The requested budget',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'The specified budget was not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'An error occurred',
        },
      },
      summary: 'Single budget',
      tags: ['Budgets'],
    }),
    validator('param', v.object({ budget_id: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/accounts',
    describeRoute({
      description: 'Returns all accounts',
      operationId: 'getAccounts',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountsResponseSchema) } },
          description: 'The list of requested accounts',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'No accounts were found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'An error occurred',
        },
      },
      summary: 'Account list',
      tags: ['Accounts'],
    }),
    validator('param', v.object({ budget_id: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/budgets/:budget_id/accounts',
    describeRoute({
      description: 'Creates a new account',
      operationId: 'createAccount',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(AccountResponseSchema) } },
          description: 'The account was successfully created',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description:
            'The request could not be understood due to malformed syntax or validation error(s).',
        },
      },
      summary: 'Create a new account',
      tags: ['Accounts'],
    }),
    validator('param', v.object({ budget_id: v.string() })),
    validator('json', PostAccountWrapperSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/accounts/:account_id',
    describeRoute({
      description: 'Returns a single account',
      operationId: 'getAccountById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountResponseSchema) } },
          description: 'The requested account',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'The requested account was not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'An error occurred',
        },
      },
      summary: 'Single account',
      tags: ['Accounts'],
    }),
    validator(
      'param',
      v.object({
        budget_id: v.string(),
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/accounts/:account_id/transactions',
    describeRoute({
      description: 'Returns all transactions for a specified account',
      operationId: 'getTransactionsByAccount',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransactionsResponseSchema) } },
          description: 'The list of requested transactions',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'No transactions were found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'An error occurred',
        },
      },
      summary: 'List account transactions',
      tags: ['Transactions'],
    }),
    validator('param', v.object({ budget_id: v.string(), account_id: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/categories',
    describeRoute({
      description:
        'Returns all categories grouped by category group.  Amounts (budgeted, activity, balance, etc.) are specific to the current budget month (UTC).',
      operationId: 'getCategories',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CategoriesResponseSchema) } },
          description: 'The categories grouped by category group',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'No categories were found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'An error occurred',
        },
      },
      summary: 'List categories',
      tags: ['Categories'],
    }),
    validator('param', v.object({ budget_id: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/categories/:category_id',
    describeRoute({
      description:
        'Returns a single category.  Amounts (budgeted, activity, balance, etc.) are specific to the current budget month (UTC).',
      operationId: 'getCategoryById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CategoryResponseSchema) } },
          description: 'The requested category',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'The category not was found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'An error occurred',
        },
      },
      summary: 'Single category',
      tags: ['Categories'],
    }),
    validator('param', v.object({ budget_id: v.string(), category_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/categories/:category_id/transactions',
    describeRoute({
      description: 'Returns all transactions for a specified category',
      operationId: 'getTransactionsByCategory',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HybridTransactionsResponseSchema) } },
          description: 'The list of requested transactions',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'No transactions were found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'An error occurred',
        },
      },
      summary: 'List category transactions',
      tags: ['Transactions'],
    }),
    validator('param', v.object({ budget_id: v.string(), category_id: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/months',
    describeRoute({
      description: 'Returns all budget months',
      operationId: 'getBudgetMonths',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MonthSummariesResponseSchema) } },
          description: 'The list of budget months',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'No budget months were found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'An error occurred',
        },
      },
      summary: 'List budget months',
      tags: ['Months'],
    }),
    validator('param', v.object({ budget_id: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/months/:month',
    describeRoute({
      description: 'Returns a single budget month',
      operationId: 'getBudgetMonth',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MonthDetailResponseSchema) } },
          description: 'The budget month detail',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'The budget month was not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'An error occurred',
        },
      },
      summary: 'Single budget month',
      tags: ['Months'],
    }),
    validator(
      'param',
      v.object({
        budget_id: v.string(),
        month: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/months/:month/categories/:category_id',
    describeRoute({
      description:
        'Returns a single category for a specific budget month.  Amounts (budgeted, activity, balance, etc.) are specific to the current budget month (UTC).',
      operationId: 'getMonthCategoryById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CategoryResponseSchema) } },
          description: 'The requested month category',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'The month category was not was found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'An error occurred',
        },
      },
      summary: 'Single category for a specific budget month',
      tags: ['Categories'],
    }),
    validator(
      'param',
      v.object({
        budget_id: v.string(),
        month: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        category_id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/budgets/:budget_id/months/:month/categories/:category_id',
    describeRoute({
      description:
        'Update a category for a specific month.  Only `budgeted` amount can be updated.',
      operationId: 'updateMonthCategory',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SaveCategoryResponseSchema) } },
          description: 'The month category was successfully updated',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description:
            'The request could not be understood due to malformed syntax or validation error(s)',
        },
      },
      summary: 'Update a category for a specific month',
      tags: ['Categories'],
    }),
    validator(
      'param',
      v.object({
        budget_id: v.string(),
        month: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        category_id: v.string(),
      }),
    ),
    validator('json', PatchMonthCategoryWrapperSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/payee_locations',
    describeRoute({
      description: 'Returns all payee locations',
      operationId: 'getPayeeLocations',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PayeeLocationsResponseSchema) } },
          description: 'The list of payee locations',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'No payees locations were found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'An error occurred',
        },
      },
      summary: 'List payee locations',
      tags: ['Payee Locations'],
    }),
    validator('param', v.object({ budget_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/payee_locations/:payee_location_id',
    describeRoute({
      description: 'Returns a single payee location',
      operationId: 'getPayeeLocationById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PayeeLocationResponseSchema) } },
          description: 'The payee location',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'The payee location was not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'An error occurred',
        },
      },
      summary: 'Single payee location',
      tags: ['Payee Locations'],
    }),
    validator('param', v.object({ budget_id: v.string(), payee_location_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/payees',
    describeRoute({
      description: 'Returns all payees',
      operationId: 'getPayees',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PayeesResponseSchema) } },
          description: 'The requested list of payees',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'No payees were found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'An error occurred',
        },
      },
      summary: 'List payees',
      tags: ['Payees'],
    }),
    validator('param', v.object({ budget_id: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/payees/:payee_id',
    describeRoute({
      description: 'Returns a single payee',
      operationId: 'getPayeeById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PayeeResponseSchema) } },
          description: 'The requested payee',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'The payee was not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'An error occurred',
        },
      },
      summary: 'Single payee',
      tags: ['Payees'],
    }),
    validator('param', v.object({ budget_id: v.string(), payee_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/payees/:payee_id/payee_locations',
    describeRoute({
      description: 'Returns all payee locations for a specified payee',
      operationId: 'getPayeeLocationsByPayee',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PayeeLocationsResponseSchema) } },
          description: 'The list of requested payee locations',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'No payees locations were found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'An error occurred',
        },
      },
      summary: 'List locations for a payee',
      tags: ['Payee Locations'],
    }),
    validator('param', v.object({ budget_id: v.string(), payee_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/payees/:payee_id/transactions',
    describeRoute({
      description: 'Returns all transactions for a specified payee',
      operationId: 'getTransactionsByPayee',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HybridTransactionsResponseSchema) } },
          description: 'The list of requested transactions',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'No transactions were found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'An error occurred',
        },
      },
      summary: 'List payee transactions',
      tags: ['Transactions'],
    }),
    validator('param', v.object({ budget_id: v.string(), payee_id: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/scheduled_transactions',
    describeRoute({
      description: 'Returns all scheduled transactions',
      operationId: 'getScheduledTransactions',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ScheduledTransactionsResponseSchema) },
          },
          description: 'The list of requested scheduled transactions',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'No scheduled transactions were found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'An error occurred',
        },
      },
      summary: 'List scheduled transactions',
      tags: ['Scheduled Transactions'],
    }),
    validator('param', v.object({ budget_id: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/scheduled_transactions/:scheduled_transaction_id',
    describeRoute({
      description: 'Returns a single scheduled transaction',
      operationId: 'getScheduledTransactionById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ScheduledTransactionResponseSchema) } },
          description: 'The requested Scheduled Transaction',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'The scheduled transaction was not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'An error occurred',
        },
      },
      summary: 'Single scheduled transaction',
      tags: ['Scheduled Transactions'],
    }),
    validator('param', v.object({ budget_id: v.string(), scheduled_transaction_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/settings',
    describeRoute({
      description: 'Returns settings for a budget',
      operationId: 'getBudgetSettingsById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BudgetSettingsResponseSchema) } },
          description: 'The requested budget settings',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'The specified Budget was not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'An error occurred',
        },
      },
      summary: 'Budget Settings',
      tags: ['Budgets'],
    }),
    validator('param', v.object({ budget_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/transactions',
    describeRoute({
      description: 'Returns budget transactions',
      operationId: 'getTransactions',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransactionsResponseSchema) } },
          description: 'The list of requested transactions',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'An error occurred',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'No transactions were found',
        },
      },
      summary: 'List transactions',
      tags: ['Transactions'],
    }),
    validator('param', v.object({ budget_id: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/budgets/:budget_id/transactions',
    describeRoute({
      description:
        'Creates a single transaction or multiple transactions.  If you provide a body containing a `transaction` object, a single transaction will be created and if you provide a body containing a `transactions` array, multiple transactions will be created.  Scheduled transactions cannot be created on this endpoint.',
      operationId: 'createTransaction',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(SaveTransactionsResponseSchema) } },
          description: 'The transaction or transactions were successfully created',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description:
            'The request could not be understood due to malformed syntax or validation error(s).',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description:
            'A transaction on the same account with the same `import_id` already exists.',
        },
      },
      summary: 'Create a single transaction or multiple transactions',
      tags: ['Transactions'],
    }),
    validator('param', v.object({ budget_id: v.string() })),
    validator('json', PostTransactionsWrapperSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/budgets/:budget_id/transactions',
    describeRoute({
      description: 'Updates multiple transactions, by `id` or `import_id`.',
      operationId: 'updateTransactions',
      responses: {
        '209': {
          content: { 'application/json': { schema: resolver(SaveTransactionsResponseSchema) } },
          description: 'The transactions were successfully updated',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description:
            'The request could not be understood due to malformed syntax or validation error(s).',
        },
      },
      summary: 'Update multiple transactions',
      tags: ['Transactions'],
    }),
    validator('param', v.object({ budget_id: v.string() })),
    validator('json', PatchTransactionsWrapperSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/budgets/:budget_id/transactions/bulk',
    describeRoute({
      description:
        "Creates multiple transactions.  Although this endpoint is still supported, it is recommended to use 'POST /budgets/{budget_id}/transactions' to create multiple transactions.",
      operationId: 'bulkCreateTransactions',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(BulkResponseSchema) } },
          description: 'The bulk request was processed successfully',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description:
            'The request could not be understood due to malformed syntax or validation error(s)',
        },
      },
      summary: 'Bulk create transactions',
      tags: ['Deprecated'],
    }),
    validator('param', v.object({ budget_id: v.string() })),
    validator('json', BulkTransactionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/budgets/:budget_id/transactions/import',
    describeRoute({
      description:
        'Imports available transactions on all linked accounts for the given budget.  Linked accounts allow transactions to be imported directly from a specified financial institution and this endpoint initiates that import.  Sending a request to this endpoint is the equivalent of clicking "Import" on each account in the web application or tapping the "New Transactions" banner in the mobile applications.  The response for this endpoint contains the transaction ids that have been imported.',
      operationId: 'importTransactions',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransactionsImportResponseSchema) } },
          description: 'The request was successful but there were no transactions to import',
        },
        '201': {
          content: { 'application/json': { schema: resolver(TransactionsImportResponseSchema) } },
          description: 'One or more transactions were imported successfully',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description:
            'The request could not be understood due to malformed syntax or validation error(s)',
        },
      },
      summary: 'Import transactions',
      tags: ['Transactions'],
    }),
    validator('param', v.object({ budget_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/transactions/:transaction_id',
    describeRoute({
      description: 'Returns a single transaction',
      operationId: 'getTransactionById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransactionResponseSchema) } },
          description: 'The requested transaction',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'The transaction was not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'An error occurred',
        },
      },
      summary: 'Single transaction',
      tags: ['Transactions'],
    }),
    validator('param', v.object({ budget_id: v.string(), transaction_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/budgets/:budget_id/transactions/:transaction_id',
    describeRoute({
      description: 'Updates a single transaction',
      operationId: 'updateTransaction',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransactionResponseSchema) } },
          description: 'The transaction was successfully updated',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description:
            'The request could not be understood due to malformed syntax or validation error(s)',
        },
      },
      summary: 'Updates an existing transaction',
      tags: ['Transactions'],
    }),
    validator('param', v.object({ budget_id: v.string(), transaction_id: v.string() })),
    validator('json', PutTransactionWrapperSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/budgets/:budget_id/transactions/:transaction_id',
    describeRoute({
      description: 'Deletes a transaction',
      operationId: 'deleteTransaction',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransactionResponseSchema) } },
          description: 'The transaction was successfully deleted',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'The transaction was not found',
        },
      },
      summary: 'Deletes an existing transaction',
      tags: ['Transactions'],
    }),
    validator('param', v.object({ budget_id: v.string(), transaction_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
