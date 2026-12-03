import { Hono } from 'hono'
import { getAccountCopyIndexHandler } from '../routes'

export const accountCopyIndexHandler = new Hono().get(
  '/accountCopyIndex',
  getAccountCopyIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
