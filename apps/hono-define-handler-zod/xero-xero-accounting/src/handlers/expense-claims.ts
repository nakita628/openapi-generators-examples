import { Hono } from 'hono'
import {
  getExpenseClaimsHandler,
  putExpenseClaimsHandler,
  getExpenseClaimsExpenseClaimIDHandler,
  postExpenseClaimsExpenseClaimIDHandler,
  getExpenseClaimsExpenseClaimIDHistoryHandler,
  putExpenseClaimsExpenseClaimIDHistoryHandler,
} from '../routes'

export const expenseClaimsHandler = new Hono()
  .get(
    '/ExpenseClaims',
    getExpenseClaimsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ExpenseClaims',
    putExpenseClaimsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ExpenseClaims/:ExpenseClaimID',
    getExpenseClaimsExpenseClaimIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ExpenseClaims/:ExpenseClaimID',
    postExpenseClaimsExpenseClaimIDHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ExpenseClaims/:ExpenseClaimID/History',
    getExpenseClaimsExpenseClaimIDHistoryHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ExpenseClaims/:ExpenseClaimID/History',
    putExpenseClaimsExpenseClaimIDHistoryHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
