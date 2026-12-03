import { Hono } from 'hono'
import { getPopularCarsHandler } from '../routes'

export const popularHandler = new Hono().get(
  '/popular/cars',
  getPopularCarsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
