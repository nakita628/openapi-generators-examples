import { Hono } from 'hono'
import { getAccountingHandler } from '../routes'

export const accountingHandler = new Hono().get(
  '/accounting',
  getAccountingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
