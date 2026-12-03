import { Hono } from 'hono'
import { getListPriceHandler } from '../routes'

export const listPriceHandler = new Hono().get(
  '/listPrice',
  getListPriceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
