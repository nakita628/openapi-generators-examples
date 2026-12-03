import { Hono } from 'hono'
import {
  getAccountStatementsHandler,
  getAccountStatementsAccountStatementIdHandler,
} from '../routes'

export const accountStatementsHandler = new Hono()
  .get(
    '/account_statements',
    getAccountStatementsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account_statements/:account_statement_id',
    getAccountStatementsAccountStatementIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
