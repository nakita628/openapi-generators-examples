import { Hono } from 'hono'
import { getSongSearchHandler } from '../routes'

export const songHandler = new Hono().get(
  '/song/search',
  getSongSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
