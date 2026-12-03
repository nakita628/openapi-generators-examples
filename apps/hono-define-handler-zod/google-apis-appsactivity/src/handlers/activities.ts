import { Hono } from 'hono'
import { getActivitiesHandler } from '../routes'

export const activitiesHandler = new Hono().get(
  '/activities',
  getActivitiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
