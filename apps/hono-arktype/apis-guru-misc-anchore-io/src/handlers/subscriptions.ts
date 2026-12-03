import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SubscriptionRequestSchema, SubscriptionUpdateSchema } from '../components'

export const subscriptionsHandler = new Hono()
  .get(
    '/subscriptions',
    sValidator('query', type({ 'subscription_key?': 'string', 'subscription_type?': 'string' })),
    sValidator('header', type({ 'x-anchore-account?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions',
    sValidator('header', type({ 'x-anchore-account?': 'string' })),
    sValidator('json', SubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId',
    sValidator('param', type({ subscriptionId: 'string' })),
    sValidator('header', type({ 'x-anchore-account?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:subscriptionId',
    sValidator('param', type({ subscriptionId: 'string' })),
    sValidator('header', type({ 'x-anchore-account?': 'string' })),
    sValidator('json', SubscriptionUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscriptions/:subscriptionId',
    sValidator('param', type({ subscriptionId: 'string' })),
    sValidator('header', type({ 'x-anchore-account?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
