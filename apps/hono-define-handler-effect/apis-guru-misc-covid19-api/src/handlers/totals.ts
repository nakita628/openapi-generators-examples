import { Hono } from 'hono'
import { getTotalsHandler } from '../routes'

export const totalsHandler = new Hono().get(
  '/totals',
  getTotalsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
