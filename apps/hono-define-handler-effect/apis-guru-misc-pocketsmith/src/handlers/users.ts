import { Hono } from 'hono'
import {
  getUsersIdHandler,
  putUsersIdHandler,
  getUsersIdAccountsHandler,
  putUsersIdAccountsHandler,
  postUsersIdAccountsHandler,
  getUsersIdAttachmentsHandler,
  postUsersIdAttachmentsHandler,
  getUsersIdBudgetHandler,
  getUsersIdBudgetSummaryHandler,
  getUsersIdCategoriesHandler,
  postUsersIdCategoriesHandler,
  getUsersIdCategoryRulesHandler,
  getUsersIdEventsHandler,
  deleteUsersIdForecastCacheHandler,
  getUsersIdInstitutionsHandler,
  postUsersIdInstitutionsHandler,
  getUsersIdLabelsHandler,
  getUsersIdSavedSearchesHandler,
  getUsersIdTransactionAccountsHandler,
  getUsersIdTransactionsHandler,
  getUsersIdTrendAnalysisHandler,
} from '../routes'

export const usersHandler = new Hono()
  .get(
    '/users/:id',
    getUsersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:id',
    putUsersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/accounts',
    getUsersIdAccountsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:id/accounts',
    putUsersIdAccountsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:id/accounts',
    postUsersIdAccountsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/attachments',
    getUsersIdAttachmentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:id/attachments',
    postUsersIdAttachmentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/budget',
    getUsersIdBudgetHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/budget_summary',
    getUsersIdBudgetSummaryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/categories',
    getUsersIdCategoriesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:id/categories',
    postUsersIdCategoriesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/category_rules',
    getUsersIdCategoryRulesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/events',
    getUsersIdEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:id/forecast_cache',
    deleteUsersIdForecastCacheHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/institutions',
    getUsersIdInstitutionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:id/institutions',
    postUsersIdInstitutionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/labels',
    getUsersIdLabelsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/saved_searches',
    getUsersIdSavedSearchesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/transaction_accounts',
    getUsersIdTransactionAccountsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/transactions',
    getUsersIdTransactionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/trend_analysis',
    getUsersIdTrendAnalysisHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
