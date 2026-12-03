import { Hono } from 'hono'
import { getSalePriceHandler } from '../routes'

export const salePriceHandler = new Hono().get(
  '/salePrice',
  getSalePriceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
