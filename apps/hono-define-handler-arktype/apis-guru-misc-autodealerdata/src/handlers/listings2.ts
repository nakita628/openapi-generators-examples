import { Hono } from 'hono'
import { getListings2Handler } from '../routes'

export const listings2Handler = new Hono().get(
  '/listings2',
  getListings2Handler(async (c, { query }) => { throw new Error('Not implemented') }),
)
