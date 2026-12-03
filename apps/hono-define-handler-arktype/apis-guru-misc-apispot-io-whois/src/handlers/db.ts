import { Hono } from 'hono'
import { getDbHandler } from '../routes'

export const dbHandler = new Hono().get(
  '/db',
  getDbHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
