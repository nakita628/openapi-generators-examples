import { Hono } from 'hono'
import {
  postEventsubscriptionsIndexHandler,
  deleteEventsubscriptionsIndexHandler,
  getEventsubscriptionsSubscriptionIdHandler,
} from '../routes'

export const eventsubscriptionsHandler = new Hono()
  .post(
    '/eventsubscriptions/',
    postEventsubscriptionsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/eventsubscriptions/',
    deleteEventsubscriptionsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eventsubscriptions/:SubscriptionId',
    getEventsubscriptionsSubscriptionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
