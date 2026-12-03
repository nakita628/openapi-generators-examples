import { Hono } from 'hono'
import { getSimilarSalePriceHandler } from '../routes'

export const similarSalePriceHandler = new Hono().get(
  '/similarSalePrice',
  getSimilarSalePriceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
