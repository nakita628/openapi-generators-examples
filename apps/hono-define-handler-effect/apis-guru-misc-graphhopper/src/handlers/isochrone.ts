import { Hono } from 'hono'
import { getIsochroneHandler } from '../routes'

export const isochroneHandler = new Hono().get(
  '/isochrone',
  getIsochroneHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
