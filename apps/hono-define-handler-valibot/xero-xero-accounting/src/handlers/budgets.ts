import { Hono } from 'hono'
import { getBudgetsHandler, getBudgetsBudgetIDHandler } from '../routes'

export const budgetsHandler = new Hono()
  .get(
    '/Budgets',
    getBudgetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Budgets/:BudgetID',
    getBudgetsBudgetIDHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
