import { Hono } from 'hono'
import { getKstHandler } from '../routes'

export const kstHandler = new Hono().get(
  '/kst',
  getKstHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
