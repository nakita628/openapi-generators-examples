import { Hono } from 'hono'
import { getKamaHandler } from '../routes'

export const kamaHandler = new Hono().get(
  '/kama',
  getKamaHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
