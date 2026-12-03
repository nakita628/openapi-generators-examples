import { Hono } from 'hono'
import {
  getSubscriptionsHandler,
  postSubscriptionsHandler,
  getSubscriptionsIdHandler,
  putSubscriptionsIdHandler,
  deleteSubscriptionsIdHandler,
  getSubscriptionsIdEventsHandler,
} from '../routes'

export const subscriptionsHandler = new Hono()
  .get(
    '/subscriptions',
    getSubscriptionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subscriptions',
    postSubscriptionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscriptions/:id',
    getSubscriptionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/subscriptions/:id',
    putSubscriptionsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/subscriptions/:id',
    deleteSubscriptionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscriptions/:id/events',
    getSubscriptionsIdEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
