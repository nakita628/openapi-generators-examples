import { Hono } from 'hono'
import { getAccountNumbersHandler } from '../routes'

export const accountHandler = new Hono().get(
  '/account/numbers',
  getAccountNumbersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
