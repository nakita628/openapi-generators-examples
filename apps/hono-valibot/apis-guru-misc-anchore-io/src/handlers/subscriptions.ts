import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SubscriptionRequestSchema, SubscriptionUpdateSchema } from '../components'

export const subscriptionsHandler = new Hono()
  .get(
    '/subscriptions',
    sValidator(
      'query',
      v.partial(v.object({ subscription_key: v.string(), subscription_type: v.string() })),
    ),
    sValidator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions',
    sValidator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    sValidator('json', SubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId',
    sValidator('param', v.object({ subscriptionId: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:subscriptionId',
    sValidator('param', v.object({ subscriptionId: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    sValidator('json', SubscriptionUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscriptions/:subscriptionId',
    sValidator('param', v.object({ subscriptionId: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
