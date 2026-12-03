import { Hono } from 'hono'
import { getTopicsHandler } from '../routes'

export const topicsHandler = new Hono().get(
  '/topics',
  getTopicsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
