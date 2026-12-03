import { Hono } from 'hono'
import { getNearestPlaceHandler } from '../routes'

export const nearestPlaceHandler = new Hono().get(
  '/nearest_place',
  getNearestPlaceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
