import { Hono } from 'hono'
import {
  getBudgetsHandler,
  postBudgetsHandler,
  getBudgetsBudgetGidHandler,
  putBudgetsBudgetGidHandler,
  deleteBudgetsBudgetGidHandler,
} from '../routes'

export const budgetsHandler = new Hono()
  .get(
    '/budgets',
    getBudgetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/budgets',
    postBudgetsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/budgets/:budget_gid',
    getBudgetsBudgetGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/budgets/:budget_gid',
    putBudgetsBudgetGidHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/budgets/:budget_gid',
    deleteBudgetsBudgetGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
