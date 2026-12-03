import { Hono } from 'hono'
import { getMaxHandler } from '../routes'

export const maxHandler = new Hono().get(
  '/max',
  getMaxHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
