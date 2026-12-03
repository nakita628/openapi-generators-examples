import { Hono } from 'hono'
import { getMidpointHandler } from '../routes'

export const midpointHandler = new Hono().get(
  '/midpoint',
  getMidpointHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
