import { Hono } from 'hono'
import { getWclpriceHandler } from '../routes'

export const wclpriceHandler = new Hono().get(
  '/wclprice',
  getWclpriceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
