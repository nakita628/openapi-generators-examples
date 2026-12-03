import { Hono } from 'hono'
import { postAccountCartAddJsonHandler } from '../routes'

export const accountCartAddJsonHandler = new Hono().post(
  '/account.cart.add.json',
  postAccountCartAddJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
