import { Hono } from 'hono'
import { getSalePriceHistogramHandler } from '../routes'

export const salePriceHistogramHandler = new Hono().get(
  '/salePriceHistogram',
  getSalePriceHistogramHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
