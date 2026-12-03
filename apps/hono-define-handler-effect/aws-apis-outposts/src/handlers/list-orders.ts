import { Hono } from 'hono'
import { getListOrdersHandler } from '../routes'

export const listOrdersHandler = new Hono().get(
  '/list-orders',
  getListOrdersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
