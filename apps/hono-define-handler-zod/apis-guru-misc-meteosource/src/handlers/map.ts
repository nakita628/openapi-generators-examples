import { Hono } from 'hono'
import { getMapHandler } from '../routes'

export const mapHandler = new Hono().get(
  '/map',
  getMapHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
