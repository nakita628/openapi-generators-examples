import { Hono } from 'hono'
import { getActivityHandler, getActivityIdHandler } from '../routes'

export const activityHandler = new Hono()
  .get(
    '/activity',
    getActivityHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/activity/:id',
    getActivityIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
