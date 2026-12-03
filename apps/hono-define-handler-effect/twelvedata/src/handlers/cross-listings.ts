import { Hono } from 'hono'
import { getCrossListingsHandler } from '../routes'

export const crossListingsHandler = new Hono().get(
  '/cross_listings',
  getCrossListingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
