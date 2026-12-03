import { Hono } from 'hono'
import {
  getSubscriptionReactivationsHandler,
  postSubscriptionReactivationsHandler,
  getSubscriptionReactivationsIdHandler,
} from '../routes'

export const subscriptionReactivationsHandler = new Hono()
  .get(
    '/subscription-reactivations',
    getSubscriptionReactivationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subscription-reactivations',
    postSubscriptionReactivationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscription-reactivations/:id',
    getSubscriptionReactivationsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
