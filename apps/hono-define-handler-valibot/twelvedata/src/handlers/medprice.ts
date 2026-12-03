import { Hono } from 'hono'
import { getMedpriceHandler } from '../routes'

export const medpriceHandler = new Hono().get(
  '/medprice',
  getMedpriceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
