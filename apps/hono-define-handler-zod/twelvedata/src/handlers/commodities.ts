import { Hono } from 'hono'
import { getCommoditiesHandler } from '../routes'

export const commoditiesHandler = new Hono().get(
  '/commodities',
  getCommoditiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
