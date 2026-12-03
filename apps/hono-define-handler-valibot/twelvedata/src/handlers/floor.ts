import { Hono } from 'hono'
import { getFloorHandler } from '../routes'

export const floorHandler = new Hono().get(
  '/floor',
  getFloorHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
