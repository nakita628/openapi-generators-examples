import { Hono } from 'hono'
import { getIncomeStatementHandler, getIncomeStatementConsolidatedHandler } from '../routes'

export const incomeStatementHandler = new Hono()
  .get(
    '/income_statement',
    getIncomeStatementHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/income_statement/consolidated',
    getIncomeStatementConsolidatedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
