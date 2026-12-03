import { Hono } from 'hono'
import {
  getStatementsHandler,
  postStatementsHandler,
  getStatementsStatementIdHandler,
} from '../routes'

export const statementsHandler = new Hono()
  .get(
    '/Statements',
    getStatementsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Statements',
    postStatementsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Statements/:statementId',
    getStatementsStatementIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
