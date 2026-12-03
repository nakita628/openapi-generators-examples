import { Hono } from 'hono'
import { getListingsHandler } from '../routes'

export const listingsHandler = new Hono().get(
  '/listings',
  getListingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
