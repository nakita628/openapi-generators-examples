import { Hono } from 'hono'
import { getAccountsHandler } from '../routes'

export const accountsHandler = new Hono().get(
  '/accounts',
  getAccountsHandler(async (c) => { throw new Error('Not implemented') }),
)
