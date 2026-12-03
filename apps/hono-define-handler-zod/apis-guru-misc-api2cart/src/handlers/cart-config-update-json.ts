import { Hono } from 'hono'
import { putCartConfigUpdateJsonHandler } from '../routes'

export const cartConfigUpdateJsonHandler = new Hono().put(
  '/cart.config.update.json',
  putCartConfigUpdateJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
