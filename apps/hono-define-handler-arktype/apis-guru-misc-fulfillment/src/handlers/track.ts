import { Hono } from 'hono'
import { getTrackHandler } from '../routes'

export const trackHandler = new Hono().get(
  '/track',
  getTrackHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
