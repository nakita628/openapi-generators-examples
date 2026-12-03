import { Hono } from 'hono'
import {
  getSubscriptionHandler,
  postSubscriptionHandler,
  getSubscriptionSupportsHandler,
  deleteSubscriptionSubscriptionIdHandler,
} from '../routes'

export const subscriptionHandler = new Hono()
  .get(
    '/subscription',
    getSubscriptionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subscription',
    postSubscriptionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscription/supports',
    getSubscriptionSupportsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/subscription/:subscriptionId',
    deleteSubscriptionSubscriptionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
