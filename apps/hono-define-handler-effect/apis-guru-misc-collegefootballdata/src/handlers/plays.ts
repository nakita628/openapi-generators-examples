import { Hono } from 'hono'
import { getPlaysHandler } from '../routes'

export const playsHandler = new Hono().get(
  '/plays',
  getPlaysHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
