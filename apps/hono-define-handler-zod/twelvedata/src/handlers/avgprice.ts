import { Hono } from 'hono'
import { getAvgpriceHandler } from '../routes'

export const avgpriceHandler = new Hono().get(
  '/avgprice',
  getAvgpriceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
