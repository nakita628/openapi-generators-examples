import { Hono } from 'hono'
import { putOrderUpdateJsonHandler } from '../routes'

export const orderUpdateJsonHandler = new Hono().put(
  '/order.update.json',
  putOrderUpdateJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
