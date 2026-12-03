import { Hono } from 'hono'
import { getStatusHandler } from '../routes'

export const statusHandler = new Hono().get(
  '/status',
  getStatusHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
