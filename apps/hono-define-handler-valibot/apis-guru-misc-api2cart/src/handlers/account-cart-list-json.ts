import { Hono } from 'hono'
import { getAccountCartListJsonHandler } from '../routes'

export const accountCartListJsonHandler = new Hono().get(
  '/account.cart.list.json',
  getAccountCartListJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
