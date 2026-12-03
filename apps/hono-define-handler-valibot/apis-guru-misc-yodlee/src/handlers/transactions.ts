import { Hono } from 'hono'
import {
  getTransactionsHandler,
  getTransactionsCategoriesHandler,
  putTransactionsCategoriesHandler,
  postTransactionsCategoriesHandler,
  getTransactionsCategoriesRulesHandler,
  postTransactionsCategoriesRulesHandler,
  putTransactionsCategoriesRulesRuleIdHandler,
  postTransactionsCategoriesRulesRuleIdHandler,
  deleteTransactionsCategoriesRulesRuleIdHandler,
  getTransactionsCategoriesTxnRulesHandler,
  deleteTransactionsCategoriesCategoryIdHandler,
  getTransactionsCountHandler,
  putTransactionsTransactionIdHandler,
} from '../routes'

export const transactionsHandler = new Hono()
  .get(
    '/transactions',
    getTransactionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/transactions/categories',
    getTransactionsCategoriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/transactions/categories',
    putTransactionsCategoriesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transactions/categories',
    postTransactionsCategoriesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/transactions/categories/rules',
    getTransactionsCategoriesRulesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transactions/categories/rules',
    postTransactionsCategoriesRulesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/transactions/categories/rules/:ruleId',
    putTransactionsCategoriesRulesRuleIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transactions/categories/rules/:ruleId',
    postTransactionsCategoriesRulesRuleIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/transactions/categories/rules/:ruleId',
    deleteTransactionsCategoriesRulesRuleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/transactions/categories/txnRules',
    getTransactionsCategoriesTxnRulesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/transactions/categories/:categoryId',
    deleteTransactionsCategoriesCategoryIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/transactions/count',
    getTransactionsCountHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/transactions/:transactionId',
    putTransactionsTransactionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
