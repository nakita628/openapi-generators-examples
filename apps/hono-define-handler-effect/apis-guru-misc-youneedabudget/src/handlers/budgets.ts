import { Hono } from 'hono'
import {
  getBudgetsHandler,
  getBudgetsBudgetIdHandler,
  getBudgetsBudgetIdAccountsHandler,
  postBudgetsBudgetIdAccountsHandler,
  getBudgetsBudgetIdAccountsAccountIdHandler,
  getBudgetsBudgetIdAccountsAccountIdTransactionsHandler,
  getBudgetsBudgetIdCategoriesHandler,
  getBudgetsBudgetIdCategoriesCategoryIdHandler,
  getBudgetsBudgetIdCategoriesCategoryIdTransactionsHandler,
  getBudgetsBudgetIdMonthsHandler,
  getBudgetsBudgetIdMonthsMonthHandler,
  getBudgetsBudgetIdMonthsMonthCategoriesCategoryIdHandler,
  patchBudgetsBudgetIdMonthsMonthCategoriesCategoryIdHandler,
  getBudgetsBudgetIdPayeeLocationsHandler,
  getBudgetsBudgetIdPayeeLocationsPayeeLocationIdHandler,
  getBudgetsBudgetIdPayeesHandler,
  getBudgetsBudgetIdPayeesPayeeIdHandler,
  getBudgetsBudgetIdPayeesPayeeIdPayeeLocationsHandler,
  getBudgetsBudgetIdPayeesPayeeIdTransactionsHandler,
  getBudgetsBudgetIdScheduledTransactionsHandler,
  getBudgetsBudgetIdScheduledTransactionsScheduledTransactionIdHandler,
  getBudgetsBudgetIdSettingsHandler,
  getBudgetsBudgetIdTransactionsHandler,
  postBudgetsBudgetIdTransactionsHandler,
  patchBudgetsBudgetIdTransactionsHandler,
  postBudgetsBudgetIdTransactionsBulkHandler,
  postBudgetsBudgetIdTransactionsImportHandler,
  getBudgetsBudgetIdTransactionsTransactionIdHandler,
  putBudgetsBudgetIdTransactionsTransactionIdHandler,
  deleteBudgetsBudgetIdTransactionsTransactionIdHandler,
} from '../routes'

export const budgetsHandler = new Hono()
  .get(
    '/budgets',
    getBudgetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/budgets/:budget_id',
    getBudgetsBudgetIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/budgets/:budget_id/accounts',
    getBudgetsBudgetIdAccountsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/budgets/:budget_id/accounts',
    postBudgetsBudgetIdAccountsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/budgets/:budget_id/accounts/:account_id',
    getBudgetsBudgetIdAccountsAccountIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/budgets/:budget_id/accounts/:account_id/transactions',
    getBudgetsBudgetIdAccountsAccountIdTransactionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/budgets/:budget_id/categories',
    getBudgetsBudgetIdCategoriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/budgets/:budget_id/categories/:category_id',
    getBudgetsBudgetIdCategoriesCategoryIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/budgets/:budget_id/categories/:category_id/transactions',
    getBudgetsBudgetIdCategoriesCategoryIdTransactionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/budgets/:budget_id/months',
    getBudgetsBudgetIdMonthsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/budgets/:budget_id/months/:month',
    getBudgetsBudgetIdMonthsMonthHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/budgets/:budget_id/months/:month/categories/:category_id',
    getBudgetsBudgetIdMonthsMonthCategoriesCategoryIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/budgets/:budget_id/months/:month/categories/:category_id',
    patchBudgetsBudgetIdMonthsMonthCategoriesCategoryIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/budgets/:budget_id/payee_locations',
    getBudgetsBudgetIdPayeeLocationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/budgets/:budget_id/payee_locations/:payee_location_id',
    getBudgetsBudgetIdPayeeLocationsPayeeLocationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/budgets/:budget_id/payees',
    getBudgetsBudgetIdPayeesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/budgets/:budget_id/payees/:payee_id',
    getBudgetsBudgetIdPayeesPayeeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/budgets/:budget_id/payees/:payee_id/payee_locations',
    getBudgetsBudgetIdPayeesPayeeIdPayeeLocationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/budgets/:budget_id/payees/:payee_id/transactions',
    getBudgetsBudgetIdPayeesPayeeIdTransactionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/budgets/:budget_id/scheduled_transactions',
    getBudgetsBudgetIdScheduledTransactionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/budgets/:budget_id/scheduled_transactions/:scheduled_transaction_id',
    getBudgetsBudgetIdScheduledTransactionsScheduledTransactionIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/budgets/:budget_id/settings',
    getBudgetsBudgetIdSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/budgets/:budget_id/transactions',
    getBudgetsBudgetIdTransactionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/budgets/:budget_id/transactions',
    postBudgetsBudgetIdTransactionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/budgets/:budget_id/transactions',
    patchBudgetsBudgetIdTransactionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/budgets/:budget_id/transactions/bulk',
    postBudgetsBudgetIdTransactionsBulkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/budgets/:budget_id/transactions/import',
    postBudgetsBudgetIdTransactionsImportHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/budgets/:budget_id/transactions/:transaction_id',
    getBudgetsBudgetIdTransactionsTransactionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/budgets/:budget_id/transactions/:transaction_id',
    putBudgetsBudgetIdTransactionsTransactionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/budgets/:budget_id/transactions/:transaction_id',
    deleteBudgetsBudgetIdTransactionsTransactionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
