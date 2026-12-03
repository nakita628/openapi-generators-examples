import { Hono } from 'hono'
import { getActivityHandler } from '../routes'

export const activityHandler = new Hono().get(
  '/activity',
  getActivityHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
