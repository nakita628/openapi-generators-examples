import { Hono } from 'hono'
import { getTyppriceHandler } from '../routes'

export const typpriceHandler = new Hono().get(
  '/typprice',
  getTyppriceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
