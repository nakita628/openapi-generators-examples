import { Hono } from 'hono'
import { getMidpriceHandler } from '../routes'

export const midpriceHandler = new Hono().get(
  '/midprice',
  getMidpriceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
