import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

export const budgetsHandler = new Hono()
  .get(
    '/budgets',
    describeRoute({
      description: 'Returns budgets list with summary information',
      operationId: 'getBudgets',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BudgetSummaryResponseSchema)),
            },
          },
          description: 'The list of budgets',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'No budgets were found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'An error occurred',
        },
      },
      summary: 'List budgets',
      tags: ['Budgets'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_accounts: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BudgetDetailResponseSchema)),
            },
          },
          description: 'The requested budget',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'The specified budget was not found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'An error occurred',
        },
      },
      summary: 'Single budget',
      tags: ['Budgets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ budget_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          last_knowledge_of_server: Type.Optional(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AccountsResponseSchema)) },
          },
          description: 'The list of requested accounts',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'No accounts were found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'An error occurred',
        },
      },
      summary: 'Account list',
      tags: ['Accounts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ budget_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          last_knowledge_of_server: Type.Optional(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AccountResponseSchema)) },
          },
          description: 'The account was successfully created',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description:
            'The request could not be understood due to malformed syntax or validation error(s).',
        },
      },
      summary: 'Create a new account',
      tags: ['Accounts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ budget_id: Type.String() }))),
    validator('json', toStandardSchemaV1(PostAccountWrapperSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/accounts/:account_id',
    describeRoute({
      description: 'Returns a single account',
      operationId: 'getAccountById',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AccountResponseSchema)) },
          },
          description: 'The requested account',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'The requested account was not found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'An error occurred',
        },
      },
      summary: 'Single account',
      tags: ['Accounts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ budget_id: Type.String(), account_id: Type.String({ format: 'uuid' }) }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TransactionsResponseSchema)),
            },
          },
          description: 'The list of requested transactions',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'No transactions were found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'An error occurred',
        },
      },
      summary: 'List account transactions',
      tags: ['Transactions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ budget_id: Type.String(), account_id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          since_date: Type.Optional(Type.String({ format: 'date' })),
          type: Type.Optional(
            Type.Union([Type.Literal('uncategorized'), Type.Literal('unapproved')]),
          ),
          last_knowledge_of_server: Type.Optional(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CategoriesResponseSchema)) },
          },
          description: 'The categories grouped by category group',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'No categories were found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'An error occurred',
        },
      },
      summary: 'List categories',
      tags: ['Categories'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ budget_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          last_knowledge_of_server: Type.Optional(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CategoryResponseSchema)) },
          },
          description: 'The requested category',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'The category not was found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'An error occurred',
        },
      },
      summary: 'Single category',
      tags: ['Categories'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ budget_id: Type.String(), category_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/categories/:category_id/transactions',
    describeRoute({
      description: 'Returns all transactions for a specified category',
      operationId: 'getTransactionsByCategory',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HybridTransactionsResponseSchema)),
            },
          },
          description: 'The list of requested transactions',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'No transactions were found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'An error occurred',
        },
      },
      summary: 'List category transactions',
      tags: ['Transactions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ budget_id: Type.String(), category_id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          since_date: Type.Optional(Type.String({ format: 'date' })),
          type: Type.Optional(
            Type.Union([Type.Literal('uncategorized'), Type.Literal('unapproved')]),
          ),
          last_knowledge_of_server: Type.Optional(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MonthSummariesResponseSchema)),
            },
          },
          description: 'The list of budget months',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'No budget months were found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'An error occurred',
        },
      },
      summary: 'List budget months',
      tags: ['Months'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ budget_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          last_knowledge_of_server: Type.Optional(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MonthDetailResponseSchema)) },
          },
          description: 'The budget month detail',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'The budget month was not found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'An error occurred',
        },
      },
      summary: 'Single budget month',
      tags: ['Months'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ budget_id: Type.String(), month: Type.String({ format: 'date' }) }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CategoryResponseSchema)) },
          },
          description: 'The requested month category',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'The month category was not was found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'An error occurred',
        },
      },
      summary: 'Single category for a specific budget month',
      tags: ['Categories'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          budget_id: Type.String(),
          month: Type.String({ format: 'date' }),
          category_id: Type.String(),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SaveCategoryResponseSchema)),
            },
          },
          description: 'The month category was successfully updated',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description:
            'The request could not be understood due to malformed syntax or validation error(s)',
        },
      },
      summary: 'Update a category for a specific month',
      tags: ['Categories'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          budget_id: Type.String(),
          month: Type.String({ format: 'date' }),
          category_id: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PatchMonthCategoryWrapperSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/payee_locations',
    describeRoute({
      description: 'Returns all payee locations',
      operationId: 'getPayeeLocations',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PayeeLocationsResponseSchema)),
            },
          },
          description: 'The list of payee locations',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'No payees locations were found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'An error occurred',
        },
      },
      summary: 'List payee locations',
      tags: ['Payee Locations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ budget_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/payee_locations/:payee_location_id',
    describeRoute({
      description: 'Returns a single payee location',
      operationId: 'getPayeeLocationById',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PayeeLocationResponseSchema)),
            },
          },
          description: 'The payee location',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'The payee location was not found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'An error occurred',
        },
      },
      summary: 'Single payee location',
      tags: ['Payee Locations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ budget_id: Type.String(), payee_location_id: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/payees',
    describeRoute({
      description: 'Returns all payees',
      operationId: 'getPayees',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PayeesResponseSchema)) },
          },
          description: 'The requested list of payees',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'No payees were found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'An error occurred',
        },
      },
      summary: 'List payees',
      tags: ['Payees'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ budget_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          last_knowledge_of_server: Type.Optional(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PayeeResponseSchema)) },
          },
          description: 'The requested payee',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'The payee was not found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'An error occurred',
        },
      },
      summary: 'Single payee',
      tags: ['Payees'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ budget_id: Type.String(), payee_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/payees/:payee_id/payee_locations',
    describeRoute({
      description: 'Returns all payee locations for a specified payee',
      operationId: 'getPayeeLocationsByPayee',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PayeeLocationsResponseSchema)),
            },
          },
          description: 'The list of requested payee locations',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'No payees locations were found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'An error occurred',
        },
      },
      summary: 'List locations for a payee',
      tags: ['Payee Locations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ budget_id: Type.String(), payee_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/payees/:payee_id/transactions',
    describeRoute({
      description: 'Returns all transactions for a specified payee',
      operationId: 'getTransactionsByPayee',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HybridTransactionsResponseSchema)),
            },
          },
          description: 'The list of requested transactions',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'No transactions were found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'An error occurred',
        },
      },
      summary: 'List payee transactions',
      tags: ['Transactions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ budget_id: Type.String(), payee_id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          since_date: Type.Optional(Type.String({ format: 'date' })),
          type: Type.Optional(
            Type.Union([Type.Literal('uncategorized'), Type.Literal('unapproved')]),
          ),
          last_knowledge_of_server: Type.Optional(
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(ScheduledTransactionsResponseSchema)),
            },
          },
          description: 'The list of requested scheduled transactions',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'No scheduled transactions were found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'An error occurred',
        },
      },
      summary: 'List scheduled transactions',
      tags: ['Scheduled Transactions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ budget_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          last_knowledge_of_server: Type.Optional(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ScheduledTransactionResponseSchema)),
            },
          },
          description: 'The requested Scheduled Transaction',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'The scheduled transaction was not found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'An error occurred',
        },
      },
      summary: 'Single scheduled transaction',
      tags: ['Scheduled Transactions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ budget_id: Type.String(), scheduled_transaction_id: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/settings',
    describeRoute({
      description: 'Returns settings for a budget',
      operationId: 'getBudgetSettingsById',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BudgetSettingsResponseSchema)),
            },
          },
          description: 'The requested budget settings',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'The specified Budget was not found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'An error occurred',
        },
      },
      summary: 'Budget Settings',
      tags: ['Budgets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ budget_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/transactions',
    describeRoute({
      description: 'Returns budget transactions',
      operationId: 'getTransactions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TransactionsResponseSchema)),
            },
          },
          description: 'The list of requested transactions',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'An error occurred',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'No transactions were found',
        },
      },
      summary: 'List transactions',
      tags: ['Transactions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ budget_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          since_date: Type.Optional(Type.String({ format: 'date' })),
          type: Type.Optional(
            Type.Union([Type.Literal('uncategorized'), Type.Literal('unapproved')]),
          ),
          last_knowledge_of_server: Type.Optional(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SaveTransactionsResponseSchema)),
            },
          },
          description: 'The transaction or transactions were successfully created',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description:
            'The request could not be understood due to malformed syntax or validation error(s).',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description:
            'A transaction on the same account with the same `import_id` already exists.',
        },
      },
      summary: 'Create a single transaction or multiple transactions',
      tags: ['Transactions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ budget_id: Type.String() }))),
    validator('json', toStandardSchemaV1(PostTransactionsWrapperSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/budgets/:budget_id/transactions',
    describeRoute({
      description: 'Updates multiple transactions, by `id` or `import_id`.',
      operationId: 'updateTransactions',
      responses: {
        '209': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SaveTransactionsResponseSchema)),
            },
          },
          description: 'The transactions were successfully updated',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description:
            'The request could not be understood due to malformed syntax or validation error(s).',
        },
      },
      summary: 'Update multiple transactions',
      tags: ['Transactions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ budget_id: Type.String() }))),
    validator('json', toStandardSchemaV1(PatchTransactionsWrapperSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BulkResponseSchema)) },
          },
          description: 'The bulk request was processed successfully',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description:
            'The request could not be understood due to malformed syntax or validation error(s)',
        },
      },
      summary: 'Bulk create transactions',
      tags: ['Deprecated'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ budget_id: Type.String() }))),
    validator('json', toStandardSchemaV1(BulkTransactionsSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TransactionsImportResponseSchema)),
            },
          },
          description: 'The request was successful but there were no transactions to import',
        },
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TransactionsImportResponseSchema)),
            },
          },
          description: 'One or more transactions were imported successfully',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description:
            'The request could not be understood due to malformed syntax or validation error(s)',
        },
      },
      summary: 'Import transactions',
      tags: ['Transactions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ budget_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/transactions/:transaction_id',
    describeRoute({
      description: 'Returns a single transaction',
      operationId: 'getTransactionById',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TransactionResponseSchema)) },
          },
          description: 'The requested transaction',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'The transaction was not found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'An error occurred',
        },
      },
      summary: 'Single transaction',
      tags: ['Transactions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ budget_id: Type.String(), transaction_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/budgets/:budget_id/transactions/:transaction_id',
    describeRoute({
      description: 'Updates a single transaction',
      operationId: 'updateTransaction',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TransactionResponseSchema)) },
          },
          description: 'The transaction was successfully updated',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description:
            'The request could not be understood due to malformed syntax or validation error(s)',
        },
      },
      summary: 'Updates an existing transaction',
      tags: ['Transactions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ budget_id: Type.String(), transaction_id: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(PutTransactionWrapperSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/budgets/:budget_id/transactions/:transaction_id',
    describeRoute({
      description: 'Deletes a transaction',
      operationId: 'deleteTransaction',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TransactionResponseSchema)) },
          },
          description: 'The transaction was successfully deleted',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'The transaction was not found',
        },
      },
      summary: 'Deletes an existing transaction',
      tags: ['Transactions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ budget_id: Type.String(), transaction_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
