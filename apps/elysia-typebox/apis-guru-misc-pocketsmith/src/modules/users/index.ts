import { Elysia, t } from 'elysia'
import {
  AccountSchema,
  AttachmentSchema,
  BudgetAnalysisSchema,
  BudgetAnalysisPackageSchema,
  CategorySchema,
  CategoryRuleSchema,
  ErrorSchema,
  EventSchema,
  InstitutionSchema,
  PeriodSchema,
  SavedSearchSchema,
  ScenarioSchema,
  TransactionSchema,
  TransactionAccountSchema,
  UserSchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    Account: AccountSchema,
    Attachment: AttachmentSchema,
    BudgetAnalysis: BudgetAnalysisSchema,
    BudgetAnalysisPackage: BudgetAnalysisPackageSchema,
    Category: CategorySchema,
    CategoryRule: CategoryRuleSchema,
    Error: ErrorSchema,
    Event: EventSchema,
    Institution: InstitutionSchema,
    Period: PeriodSchema,
    SavedSearch: SavedSearchSchema,
    Scenario: ScenarioSchema,
    Transaction: TransactionSchema,
    TransactionAccount: TransactionAccountSchema,
    User: UserSchema,
  })
  .get('/users/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersByIdParams,
    response: { 200: 'User', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Users'],
      summary: 'Get user',
      description:
        'Gets a user by ID. You must be authorised as the target user in order to make this request.',
      operationId: 'getUsersById',
    },
  })
  .put('/users/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.putUsersByIdParams,
    body: UsersModel.putUsersByIdBody,
    response: { 200: 'User', 403: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['Users'],
      summary: 'Update user',
      description:
        'Updates the user by their ID. You must be authorised as the target user in order to make this request.',
      operationId: 'putUsersById',
    },
  })
  .get('/users/:id/accounts', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersByIdAccountsParams,
    response: { 200: UsersModel.getUsersByIdAccountsResponse200, 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Accounts'],
      summary: 'List accounts in user',
      description: 'Lists all accounts belonging to the user by their ID.',
      operationId: 'getUsersByIdAccounts',
    },
  })
  .put('/users/:id/accounts', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.putUsersByIdAccountsParams,
    body: UsersModel.putUsersByIdAccountsBody,
    response: {
      200: UsersModel.putUsersByIdAccountsResponse200,
      400: 'Error',
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Accounts'],
      summary: 'Update the display order of accounts in user',
      description:
        'Updates the display order of accounts belonging to the user, by accepting an array of accounts in their new display order.',
      operationId: 'putUsersByIdAccounts',
    },
  })
  .post('/users/:id/accounts', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.postUsersByIdAccountsParams,
    body: UsersModel.postUsersByIdAccountsBody,
    response: { 201: 'Account', 403: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['Accounts'],
      summary: 'Create an account in user',
      description: 'Creates and returns an account belonging to the user by their ID.',
      operationId: 'postUsersByIdAccounts',
    },
  })
  .get('/users/:id/attachments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersByIdAttachmentsParams,
    query: UsersModel.getUsersByIdAttachmentsQuery,
    response: { 200: UsersModel.getUsersByIdAttachmentsResponse200, 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Attachments'],
      summary: 'Lists attachments in user',
      description: 'Lists attachments belonging to a user by their ID.',
      operationId: 'getUsersByIdAttachments',
    },
  })
  .post('/users/:id/attachments', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.postUsersByIdAttachmentsParams,
    body: UsersModel.postUsersByIdAttachmentsBody,
    response: { 200: 'Attachment', 403: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['Attachments'],
      summary: 'Create attachment in user',
      description: 'Creates an attachment belonging to the user by their ID.',
      operationId: 'postUsersByIdAttachments',
    },
  })
  .get('/users/:id/budget', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersByIdBudgetParams,
    query: UsersModel.getUsersByIdBudgetQuery,
    response: { 200: UsersModel.getUsersByIdBudgetResponse200 },
    detail: {
      tags: ['Budgeting'],
      summary: 'List budget for user',
      description:
        "Lists the user's budget, consisting of one or more budget analysis packages, one per category. Akin to the list on the Budget page in PocketSmith.",
      operationId: 'getUsersByIdBudget',
    },
  })
  .get('/users/:id/budget_summary', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersByIdBudget_summaryParams,
    query: UsersModel.getUsersByIdBudget_summaryQuery,
    response: {
      200: UsersModel.getUsersByIdBudget_summaryResponse200,
      400: 'Error',
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Budgeting'],
      summary: 'Get budget summary for user',
      description:
        "Get the user's budget summary, containing an expense and income analysis for all categories (excluding transfer categories) for the given period and date range. Akin to the overall budget shown on the Budget page in PocketSmith.",
      operationId: 'getUsersByIdBudget_summary',
    },
  })
  .get('/users/:id/categories', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersByIdCategoriesParams,
    response: { 200: UsersModel.getUsersByIdCategoriesResponse200, 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Categories'],
      summary: 'List categories in user',
      description: 'Lists all categories belonging to a user by their ID.',
      operationId: 'getUsersByIdCategories',
    },
  })
  .post('/users/:id/categories', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.postUsersByIdCategoriesParams,
    body: UsersModel.postUsersByIdCategoriesBody,
    response: { 201: 'Category', 403: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['Categories'],
      summary: 'Create category in user',
      description: 'Creates a category belonging to the user by their ID.',
      operationId: 'postUsersByIdCategories',
    },
  })
  .get('/users/:id/category_rules', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersByIdCategory_rulesParams,
    response: { 200: UsersModel.getUsersByIdCategory_rulesResponse200, 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Category Rules'],
      summary: 'List category rules in user',
      description: 'Lists all category rules belonging to a user by their ID.',
      operationId: 'getUsersByIdCategory_rules',
    },
  })
  .get('/users/:id/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersByIdEventsParams,
    query: UsersModel.getUsersByIdEventsQuery,
    response: { 200: UsersModel.getUsersByIdEventsResponse200, 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Events'],
      summary: 'List events in user.',
      description: 'Lists events belonging to a user by their ID.',
      operationId: 'getUsersByIdEvents',
    },
  })
  .delete('/users/:id/forecast_cache', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.deleteUsersByIdForecast_cacheParams,
    response: { 204: t.Void(), 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Budgeting'],
      summary: 'Delete forecast cache for user',
      description: "Delete the user's cached forecast by recalculating the forecast.",
      operationId: 'deleteUsersByIdForecast_cache',
    },
  })
  .get('/users/:id/institutions', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersByIdInstitutionsParams,
    response: { 200: UsersModel.getUsersByIdInstitutionsResponse200, 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Institutions'],
      summary: 'List institutions in user',
      description: 'Lists all the institutions belonging to the user.',
      operationId: 'getUsersByIdInstitutions',
    },
  })
  .post('/users/:id/institutions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.postUsersByIdInstitutionsParams,
    body: UsersModel.postUsersByIdInstitutionsBody,
    response: { 201: 'Institution', 403: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['Institutions'],
      summary: 'Create institution in user',
      description: 'Creates an institution belonging to a user.',
      operationId: 'postUsersByIdInstitutions',
    },
  })
  .get('/users/:id/labels', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersByIdLabelsParams,
    response: { 200: UsersModel.getUsersByIdLabelsResponse200, 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Labels'],
      summary: 'List labels in user',
      description: 'Lists labels belonging to a user by their ID.',
      operationId: 'getUsersByIdLabels',
    },
  })
  .get('/users/:id/saved_searches', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersByIdSaved_searchesParams,
    response: { 200: UsersModel.getUsersByIdSaved_searchesResponse200, 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Saved Searches'],
      summary: 'List saved searches in user',
      description: 'Lists saved searches belonging to a user by their ID.',
      operationId: 'getUsersByIdSaved_searches',
    },
  })
  .get('/users/:id/transaction_accounts', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersByIdTransaction_accountsParams,
    response: {
      200: UsersModel.getUsersByIdTransaction_accountsResponse200,
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Transaction Accounts'],
      summary: 'List transaction accounts in user',
      description: 'List all transaction accounts belonging to a user.',
      operationId: 'getUsersByIdTransaction_accounts',
    },
  })
  .get('/users/:id/transactions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersByIdTransactionsParams,
    query: UsersModel.getUsersByIdTransactionsQuery,
    response: {
      200: UsersModel.getUsersByIdTransactionsResponse200,
      400: 'Error',
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Transactions'],
      summary: 'List transactions in user',
      description: 'Lists transactions belonging to a user by their ID.',
      operationId: 'getUsersByIdTransactions',
    },
  })
  .get('/users/:id/trend_analysis', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersByIdTrend_analysisParams,
    query: UsersModel.getUsersByIdTrend_analysisQuery,
    response: {
      200: UsersModel.getUsersByIdTrend_analysisResponse200,
      400: 'Error',
      403: 'Error',
      404: 'Error',
      422: 'Error',
    },
    detail: {
      tags: ['Budgeting'],
      summary: 'Get trend analysis for user',
      description:
        'Get an income and/or expense budget analysis for the given date range and period across any number of categories and scenarios. Akin to the Trends page in PocketSmith.',
      operationId: 'getUsersByIdTrend_analysis',
    },
  })
