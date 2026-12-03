import { Hono } from 'hono'
import { getProductSummarySearchHandler } from '../routes'

export const productSummaryHandler = new Hono().get(
  '/product_summary/search',
  getProductSummarySearchHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
