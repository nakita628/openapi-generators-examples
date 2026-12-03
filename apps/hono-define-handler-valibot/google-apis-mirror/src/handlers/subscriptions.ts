import { Hono } from 'hono'
import {
  getSubscriptionsHandler,
  postSubscriptionsHandler,
  putSubscriptionsIdHandler,
  deleteSubscriptionsIdHandler,
} from '../routes'

export const subscriptionsHandler = new Hono()
  .get(
    '/subscriptions',
    getSubscriptionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subscriptions',
    postSubscriptionsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/subscriptions/:id',
    putSubscriptionsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/subscriptions/:id',
    deleteSubscriptionsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
