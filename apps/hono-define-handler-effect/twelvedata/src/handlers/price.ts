import { Hono } from 'hono'
import { getPriceHandler } from '../routes'

export const priceHandler = new Hono().get(
  '/price',
  getPriceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
