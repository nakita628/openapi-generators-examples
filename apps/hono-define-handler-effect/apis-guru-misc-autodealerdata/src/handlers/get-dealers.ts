import { Hono } from 'hono'
import { getGetDealersHandler } from '../routes'

export const getDealersHandler = new Hono().get(
  '/getDealers',
  getGetDealersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
