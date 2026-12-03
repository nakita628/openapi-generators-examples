import { Hono } from 'hono'
import { getNearbyHandler } from '../routes'

export const nearbyHandler = new Hono().get(
  '/nearby',
  getNearbyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
