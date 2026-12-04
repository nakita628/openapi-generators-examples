import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  InsertAddressesforSubscriptionRequestSchema,
  UpdateSubscriptionsbySubscriptionIdRequestSchema,
} from '../components'

export const subscriptionsHandler = new Hono()
  .get(
    '/subscriptions',
    sValidator('query', type({ customerId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/list',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId',
    sValidator('param', type({ subscriptionId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/subscriptions/:subscriptionId',
    sValidator('param', type({ subscriptionId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', UpdateSubscriptionsbySubscriptionIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:subscriptionId/addresses',
    sValidator('param', type({ subscriptionId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', type(InsertAddressesforSubscriptionRequestSchema).array().describe('')),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/subscriptions/:subscriptionId/cancel',
    sValidator('param', type({ subscriptionId: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/frequency-options',
    sValidator('param', type({ subscriptionId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
