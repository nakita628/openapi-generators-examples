import { Hono } from 'hono'
import {
  getSubscriptionCancellationsHandler,
  postSubscriptionCancellationsHandler,
  getSubscriptionCancellationsIdHandler,
  putSubscriptionCancellationsIdHandler,
  deleteSubscriptionCancellationsIdHandler,
} from '../routes'

export const subscriptionCancellationsHandler = new Hono()
  .get(
    '/subscription-cancellations',
    getSubscriptionCancellationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subscription-cancellations',
    postSubscriptionCancellationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscription-cancellations/:id',
    getSubscriptionCancellationsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/subscription-cancellations/:id',
    putSubscriptionCancellationsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/subscription-cancellations/:id',
    deleteSubscriptionCancellationsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
