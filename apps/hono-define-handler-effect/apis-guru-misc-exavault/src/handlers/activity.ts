import { Hono } from 'hono'
import { getActivitySessionHandler, getActivityWebhooksHandler } from '../routes'

export const activityHandler = new Hono()
  .get(
    '/activity/session',
    getActivitySessionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/activity/webhooks',
    getActivityWebhooksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
