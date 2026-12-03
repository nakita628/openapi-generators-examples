import { Elysia } from 'elysia'
import {
  AccountSchema,
  AccountResponseSchema,
  AccountTypeSchema,
  AccountsResponseSchema,
  BudgetDetailSchema,
  BudgetDetailResponseSchema,
  BudgetSettingsSchema,
  BudgetSettingsResponseSchema,
  BudgetSummarySchema,
  BudgetSummaryResponseSchema,
  BulkResponseSchema,
  BulkTransactionsSchema,
  CategoriesResponseSchema,
  CategorySchema,
  CategoryGroupSchema,
  CategoryGroupWithCategoriesSchema,
  CategoryResponseSchema,
  CurrencyFormatSchema,
  DateFormatSchema,
  ErrorDetailSchema,
  ErrorResponseSchema,
  HybridTransactionSchema,
  HybridTransactionsResponseSchema,
  LoanAccountPeriodicValueSchema,
  MonthDetailSchema,
  MonthDetailResponseSchema,
  MonthSummariesResponseSchema,
  MonthSummarySchema,
  PatchMonthCategoryWrapperSchema,
  PatchTransactionsWrapperSchema,
  PayeeSchema,
  PayeeLocationSchema,
  PayeeLocationResponseSchema,
  PayeeLocationsResponseSchema,
  PayeeResponseSchema,
  PayeesResponseSchema,
  PostAccountWrapperSchema,
  PostTransactionsWrapperSchema,
  PutTransactionWrapperSchema,
  SaveAccountSchema,
  SaveCategoryResponseSchema,
  SaveMonthCategorySchema,
  SaveSubTransactionSchema,
  SaveTransactionSchema,
  SaveTransactionWithIdSchema,
  SaveTransactionWithOptionalFieldsSchema,
  SaveTransactionsResponseSchema,
  ScheduledSubTransactionSchema,
  ScheduledTransactionDetailSchema,
  ScheduledTransactionResponseSchema,
  ScheduledTransactionSummarySchema,
  ScheduledTransactionsResponseSchema,
  SubTransactionSchema,
  TransactionDetailSchema,
  TransactionResponseSchema,
  TransactionSummarySchema,
  TransactionsImportResponseSchema,
  TransactionsResponseSchema,
} from '../../components/schemas'
import { BudgetsModel } from './model'

export const budgets = new Elysia()
  .model({
    Account: AccountSchema,
    AccountResponse: AccountResponseSchema,
    AccountType: AccountTypeSchema,
    AccountsResponse: AccountsResponseSchema,
    BudgetDetail: BudgetDetailSchema,
    BudgetDetailResponse: BudgetDetailResponseSchema,
    BudgetSettings: BudgetSettingsSchema,
    BudgetSettingsResponse: BudgetSettingsResponseSchema,
    BudgetSummary: BudgetSummarySchema,
    BudgetSummaryResponse: BudgetSummaryResponseSchema,
    BulkResponse: BulkResponseSchema,
    BulkTransactions: BulkTransactionsSchema,
    CategoriesResponse: CategoriesResponseSchema,
    Category: CategorySchema,
    CategoryGroup: CategoryGroupSchema,
    CategoryGroupWithCategories: CategoryGroupWithCategoriesSchema,
    CategoryResponse: CategoryResponseSchema,
    CurrencyFormat: CurrencyFormatSchema,
    DateFormat: DateFormatSchema,
    ErrorDetail: ErrorDetailSchema,
    ErrorResponse: ErrorResponseSchema,
    HybridTransaction: HybridTransactionSchema,
    HybridTransactionsResponse: HybridTransactionsResponseSchema,
    LoanAccountPeriodicValue: LoanAccountPeriodicValueSchema,
    MonthDetail: MonthDetailSchema,
    MonthDetailResponse: MonthDetailResponseSchema,
    MonthSummariesResponse: MonthSummariesResponseSchema,
    MonthSummary: MonthSummarySchema,
    PatchMonthCategoryWrapper: PatchMonthCategoryWrapperSchema,
    PatchTransactionsWrapper: PatchTransactionsWrapperSchema,
    Payee: PayeeSchema,
    PayeeLocation: PayeeLocationSchema,
    PayeeLocationResponse: PayeeLocationResponseSchema,
    PayeeLocationsResponse: PayeeLocationsResponseSchema,
    PayeeResponse: PayeeResponseSchema,
    PayeesResponse: PayeesResponseSchema,
    PostAccountWrapper: PostAccountWrapperSchema,
    PostTransactionsWrapper: PostTransactionsWrapperSchema,
    PutTransactionWrapper: PutTransactionWrapperSchema,
    SaveAccount: SaveAccountSchema,
    SaveCategoryResponse: SaveCategoryResponseSchema,
    SaveMonthCategory: SaveMonthCategorySchema,
    SaveSubTransaction: SaveSubTransactionSchema,
    SaveTransaction: SaveTransactionSchema,
    SaveTransactionWithId: SaveTransactionWithIdSchema,
    SaveTransactionWithOptionalFields: SaveTransactionWithOptionalFieldsSchema,
    SaveTransactionsResponse: SaveTransactionsResponseSchema,
    ScheduledSubTransaction: ScheduledSubTransactionSchema,
    ScheduledTransactionDetail: ScheduledTransactionDetailSchema,
    ScheduledTransactionResponse: ScheduledTransactionResponseSchema,
    ScheduledTransactionSummary: ScheduledTransactionSummarySchema,
    ScheduledTransactionsResponse: ScheduledTransactionsResponseSchema,
    SubTransaction: SubTransactionSchema,
    TransactionDetail: TransactionDetailSchema,
    TransactionResponse: TransactionResponseSchema,
    TransactionSummary: TransactionSummarySchema,
    TransactionsImportResponse: TransactionsImportResponseSchema,
    TransactionsResponse: TransactionsResponseSchema,
  })
  .get('/budgets', ({ query }) => { throw new Error('Not implemented') }, {
    query: BudgetsModel.getBudgetsQuery,
    response: { 200: 'BudgetSummaryResponse', 404: 'ErrorResponse', default: 'ErrorResponse' },
    detail: {
      tags: ['Budgets'],
      summary: 'List budgets',
      description: 'Returns budgets list with summary information',
      operationId: 'getBudgets',
    },
  })
  .get('/budgets/:budget_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BudgetsModel.getBudgetByIdParams,
    query: BudgetsModel.getBudgetByIdQuery,
    response: { 200: 'BudgetDetailResponse', 404: 'ErrorResponse', default: 'ErrorResponse' },
    detail: {
      tags: ['Budgets'],
      summary: 'Single budget',
      description:
        'Returns a single budget with all related entities.  This resource is effectively a full budget export.',
      operationId: 'getBudgetById',
    },
  })
  .get('/budgets/:budget_id/accounts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BudgetsModel.getAccountsParams,
    query: BudgetsModel.getAccountsQuery,
    response: { 200: 'AccountsResponse', 404: 'ErrorResponse', default: 'ErrorResponse' },
    detail: {
      tags: ['Accounts'],
      summary: 'Account list',
      description: 'Returns all accounts',
      operationId: 'getAccounts',
    },
  })
  .post('/budgets/:budget_id/accounts', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: BudgetsModel.createAccountParams,
    body: 'PostAccountWrapper',
    response: { 201: 'AccountResponse', 400: 'ErrorResponse' },
    detail: {
      tags: ['Accounts'],
      summary: 'Create a new account',
      description: 'Creates a new account',
      operationId: 'createAccount',
    },
  })
  .get('/budgets/:budget_id/accounts/:account_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BudgetsModel.getAccountByIdParams,
    response: { 200: 'AccountResponse', 404: 'ErrorResponse', default: 'ErrorResponse' },
    detail: {
      tags: ['Accounts'],
      summary: 'Single account',
      description: 'Returns a single account',
      operationId: 'getAccountById',
    },
  })
  .get('/budgets/:budget_id/accounts/:account_id/transactions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BudgetsModel.getTransactionsByAccountParams,
    query: BudgetsModel.getTransactionsByAccountQuery,
    response: { 200: 'TransactionsResponse', 404: 'ErrorResponse', default: 'ErrorResponse' },
    detail: {
      tags: ['Transactions'],
      summary: 'List account transactions',
      description: 'Returns all transactions for a specified account',
      operationId: 'getTransactionsByAccount',
    },
  })
  .get('/budgets/:budget_id/categories', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BudgetsModel.getCategoriesParams,
    query: BudgetsModel.getCategoriesQuery,
    response: { 200: 'CategoriesResponse', 404: 'ErrorResponse', default: 'ErrorResponse' },
    detail: {
      tags: ['Categories'],
      summary: 'List categories',
      description:
        'Returns all categories grouped by category group.  Amounts (budgeted, activity, balance, etc.) are specific to the current budget month (UTC).',
      operationId: 'getCategories',
    },
  })
  .get('/budgets/:budget_id/categories/:category_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BudgetsModel.getCategoryByIdParams,
    response: { 200: 'CategoryResponse', 404: 'ErrorResponse', default: 'ErrorResponse' },
    detail: {
      tags: ['Categories'],
      summary: 'Single category',
      description:
        'Returns a single category.  Amounts (budgeted, activity, balance, etc.) are specific to the current budget month (UTC).',
      operationId: 'getCategoryById',
    },
  })
  .get('/budgets/:budget_id/categories/:category_id/transactions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BudgetsModel.getTransactionsByCategoryParams,
    query: BudgetsModel.getTransactionsByCategoryQuery,
    response: { 200: 'HybridTransactionsResponse', 404: 'ErrorResponse', default: 'ErrorResponse' },
    detail: {
      tags: ['Transactions'],
      summary: 'List category transactions',
      description: 'Returns all transactions for a specified category',
      operationId: 'getTransactionsByCategory',
    },
  })
  .get('/budgets/:budget_id/months', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BudgetsModel.getBudgetMonthsParams,
    query: BudgetsModel.getBudgetMonthsQuery,
    response: { 200: 'MonthSummariesResponse', 404: 'ErrorResponse', default: 'ErrorResponse' },
    detail: {
      tags: ['Months'],
      summary: 'List budget months',
      description: 'Returns all budget months',
      operationId: 'getBudgetMonths',
    },
  })
  .get('/budgets/:budget_id/months/:month', ({ params }) => { throw new Error('Not implemented') }, {
    params: BudgetsModel.getBudgetMonthParams,
    response: { 200: 'MonthDetailResponse', 404: 'ErrorResponse', default: 'ErrorResponse' },
    detail: {
      tags: ['Months'],
      summary: 'Single budget month',
      description: 'Returns a single budget month',
      operationId: 'getBudgetMonth',
    },
  })
  .get('/budgets/:budget_id/months/:month/categories/:category_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BudgetsModel.getMonthCategoryByIdParams,
    response: { 200: 'CategoryResponse', 404: 'ErrorResponse', default: 'ErrorResponse' },
    detail: {
      tags: ['Categories'],
      summary: 'Single category for a specific budget month',
      description:
        'Returns a single category for a specific budget month.  Amounts (budgeted, activity, balance, etc.) are specific to the current budget month (UTC).',
      operationId: 'getMonthCategoryById',
    },
  })
  .patch('/budgets/:budget_id/months/:month/categories/:category_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: BudgetsModel.updateMonthCategoryParams,
    body: 'PatchMonthCategoryWrapper',
    response: { 200: 'SaveCategoryResponse', 400: 'ErrorResponse' },
    detail: {
      tags: ['Categories'],
      summary: 'Update a category for a specific month',
      description:
        'Update a category for a specific month.  Only `budgeted` amount can be updated.',
      operationId: 'updateMonthCategory',
    },
  })
  .get('/budgets/:budget_id/payee_locations', ({ params }) => { throw new Error('Not implemented') }, {
    params: BudgetsModel.getPayeeLocationsParams,
    response: { 200: 'PayeeLocationsResponse', 404: 'ErrorResponse', default: 'ErrorResponse' },
    detail: {
      tags: ['Payee Locations'],
      summary: 'List payee locations',
      description: 'Returns all payee locations',
      operationId: 'getPayeeLocations',
    },
  })
  .get('/budgets/:budget_id/payee_locations/:payee_location_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BudgetsModel.getPayeeLocationByIdParams,
    response: { 200: 'PayeeLocationResponse', 404: 'ErrorResponse', default: 'ErrorResponse' },
    detail: {
      tags: ['Payee Locations'],
      summary: 'Single payee location',
      description: 'Returns a single payee location',
      operationId: 'getPayeeLocationById',
    },
  })
  .get('/budgets/:budget_id/payees', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BudgetsModel.getPayeesParams,
    query: BudgetsModel.getPayeesQuery,
    response: { 200: 'PayeesResponse', 404: 'ErrorResponse', default: 'ErrorResponse' },
    detail: {
      tags: ['Payees'],
      summary: 'List payees',
      description: 'Returns all payees',
      operationId: 'getPayees',
    },
  })
  .get('/budgets/:budget_id/payees/:payee_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BudgetsModel.getPayeeByIdParams,
    response: { 200: 'PayeeResponse', 404: 'ErrorResponse', default: 'ErrorResponse' },
    detail: {
      tags: ['Payees'],
      summary: 'Single payee',
      description: 'Returns a single payee',
      operationId: 'getPayeeById',
    },
  })
  .get('/budgets/:budget_id/payees/:payee_id/payee_locations', ({ params }) => { throw new Error('Not implemented') }, {
    params: BudgetsModel.getPayeeLocationsByPayeeParams,
    response: { 200: 'PayeeLocationsResponse', 404: 'ErrorResponse', default: 'ErrorResponse' },
    detail: {
      tags: ['Payee Locations'],
      summary: 'List locations for a payee',
      description: 'Returns all payee locations for a specified payee',
      operationId: 'getPayeeLocationsByPayee',
    },
  })
  .get('/budgets/:budget_id/payees/:payee_id/transactions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BudgetsModel.getTransactionsByPayeeParams,
    query: BudgetsModel.getTransactionsByPayeeQuery,
    response: { 200: 'HybridTransactionsResponse', 404: 'ErrorResponse', default: 'ErrorResponse' },
    detail: {
      tags: ['Transactions'],
      summary: 'List payee transactions',
      description: 'Returns all transactions for a specified payee',
      operationId: 'getTransactionsByPayee',
    },
  })
  .get('/budgets/:budget_id/scheduled_transactions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BudgetsModel.getScheduledTransactionsParams,
    query: BudgetsModel.getScheduledTransactionsQuery,
    response: {
      200: 'ScheduledTransactionsResponse',
      404: 'ErrorResponse',
      default: 'ErrorResponse',
    },
    detail: {
      tags: ['Scheduled Transactions'],
      summary: 'List scheduled transactions',
      description: 'Returns all scheduled transactions',
      operationId: 'getScheduledTransactions',
    },
  })
  .get('/budgets/:budget_id/scheduled_transactions/:scheduled_transaction_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BudgetsModel.getScheduledTransactionByIdParams,
    response: {
      200: 'ScheduledTransactionResponse',
      404: 'ErrorResponse',
      default: 'ErrorResponse',
    },
    detail: {
      tags: ['Scheduled Transactions'],
      summary: 'Single scheduled transaction',
      description: 'Returns a single scheduled transaction',
      operationId: 'getScheduledTransactionById',
    },
  })
  .get('/budgets/:budget_id/settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: BudgetsModel.getBudgetSettingsByIdParams,
    response: { 200: 'BudgetSettingsResponse', 404: 'ErrorResponse', default: 'ErrorResponse' },
    detail: {
      tags: ['Budgets'],
      summary: 'Budget Settings',
      description: 'Returns settings for a budget',
      operationId: 'getBudgetSettingsById',
    },
  })
  .get('/budgets/:budget_id/transactions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BudgetsModel.getTransactionsParams,
    query: BudgetsModel.getTransactionsQuery,
    response: { 200: 'TransactionsResponse', 400: 'ErrorResponse', 404: 'ErrorResponse' },
    detail: {
      tags: ['Transactions'],
      summary: 'List transactions',
      description: 'Returns budget transactions',
      operationId: 'getTransactions',
    },
  })
  .post('/budgets/:budget_id/transactions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: BudgetsModel.createTransactionParams,
    body: 'PostTransactionsWrapper',
    response: { 201: 'SaveTransactionsResponse', 400: 'ErrorResponse', 409: 'ErrorResponse' },
    detail: {
      tags: ['Transactions'],
      summary: 'Create a single transaction or multiple transactions',
      description:
        'Creates a single transaction or multiple transactions.  If you provide a body containing a `transaction` object, a single transaction will be created and if you provide a body containing a `transactions` array, multiple transactions will be created.  Scheduled transactions cannot be created on this endpoint.',
      operationId: 'createTransaction',
    },
  })
  .patch('/budgets/:budget_id/transactions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: BudgetsModel.updateTransactionsParams,
    body: 'PatchTransactionsWrapper',
    response: { 209: 'SaveTransactionsResponse', 400: 'ErrorResponse' },
    detail: {
      tags: ['Transactions'],
      summary: 'Update multiple transactions',
      description: 'Updates multiple transactions, by `id` or `import_id`.',
      operationId: 'updateTransactions',
    },
  })
  .post('/budgets/:budget_id/transactions/bulk', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: BudgetsModel.bulkCreateTransactionsParams,
    body: 'BulkTransactions',
    response: { 201: 'BulkResponse', 400: 'ErrorResponse' },
    detail: {
      tags: ['Deprecated'],
      summary: 'Bulk create transactions',
      description:
        "Creates multiple transactions.  Although this endpoint is still supported, it is recommended to use 'POST /budgets/{budget_id}/transactions' to create multiple transactions.",
      operationId: 'bulkCreateTransactions',
    },
  })
  .post('/budgets/:budget_id/transactions/import', ({ params }) => { throw new Error('Not implemented') }, {
    params: BudgetsModel.importTransactionsParams,
    response: {
      200: 'TransactionsImportResponse',
      201: 'TransactionsImportResponse',
      400: 'ErrorResponse',
    },
    detail: {
      tags: ['Transactions'],
      summary: 'Import transactions',
      description:
        'Imports available transactions on all linked accounts for the given budget.  Linked accounts allow transactions to be imported directly from a specified financial institution and this endpoint initiates that import.  Sending a request to this endpoint is the equivalent of clicking "Import" on each account in the web application or tapping the "New Transactions" banner in the mobile applications.  The response for this endpoint contains the transaction ids that have been imported.',
      operationId: 'importTransactions',
    },
  })
  .get('/budgets/:budget_id/transactions/:transaction_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BudgetsModel.getTransactionByIdParams,
    response: { 200: 'TransactionResponse', 404: 'ErrorResponse', default: 'ErrorResponse' },
    detail: {
      tags: ['Transactions'],
      summary: 'Single transaction',
      description: 'Returns a single transaction',
      operationId: 'getTransactionById',
    },
  })
  .put('/budgets/:budget_id/transactions/:transaction_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: BudgetsModel.updateTransactionParams,
    body: 'PutTransactionWrapper',
    response: { 200: 'TransactionResponse', 400: 'ErrorResponse' },
    detail: {
      tags: ['Transactions'],
      summary: 'Updates an existing transaction',
      description: 'Updates a single transaction',
      operationId: 'updateTransaction',
    },
  })
  .delete('/budgets/:budget_id/transactions/:transaction_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BudgetsModel.deleteTransactionParams,
    response: { 200: 'TransactionResponse', 404: 'ErrorResponse' },
    detail: {
      tags: ['Transactions'],
      summary: 'Deletes an existing transaction',
      description: 'Deletes a transaction',
      operationId: 'deleteTransaction',
    },
  })
