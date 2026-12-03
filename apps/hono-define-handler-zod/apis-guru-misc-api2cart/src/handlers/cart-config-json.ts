import { Hono } from 'hono'
import { getCartConfigJsonHandler } from '../routes'

export const cartConfigJsonHandler = new Hono().get(
  '/cart.config.json',
  getCartConfigJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
