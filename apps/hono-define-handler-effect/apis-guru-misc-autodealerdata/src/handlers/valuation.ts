import { Hono } from 'hono'
import { getValuationHandler } from '../routes'

export const valuationHandler = new Hono().get(
  '/valuation',
  getValuationHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
