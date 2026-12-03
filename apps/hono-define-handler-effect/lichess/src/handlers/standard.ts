import { Hono } from 'hono'
import { getStandardHandler } from '../routes'

export const standardHandler = new Hono().get(
  '/standard',
  getStandardHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
