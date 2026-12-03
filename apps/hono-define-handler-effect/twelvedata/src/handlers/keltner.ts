import { Hono } from 'hono'
import { getKeltnerHandler } from '../routes'

export const keltnerHandler = new Hono().get(
  '/keltner',
  getKeltnerHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
