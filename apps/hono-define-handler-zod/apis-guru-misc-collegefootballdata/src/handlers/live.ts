import { Hono } from 'hono'
import { getLivePlaysHandler } from '../routes'

export const liveHandler = new Hono().get(
  '/live/plays',
  getLivePlaysHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
