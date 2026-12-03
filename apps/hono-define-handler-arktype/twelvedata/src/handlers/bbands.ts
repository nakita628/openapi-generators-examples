import { Hono } from 'hono'
import { getBbandsHandler } from '../routes'

export const bbandsHandler = new Hono().get(
  '/bbands',
  getBbandsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
