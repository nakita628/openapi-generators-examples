import { Hono } from 'hono'
import { getStatusHandler } from '../routes'

export const statusHandler = new Hono().get(
  '/status',
  getStatusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
