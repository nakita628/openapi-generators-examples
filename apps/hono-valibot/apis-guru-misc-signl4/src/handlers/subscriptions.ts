import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PrepaidSettingsInfoSchema, SubscriptionProfileSchema } from '../components'

export const subscriptionsHandler = new Hono()
  .get('/subscriptions', (c) => { throw new Error('Not implemented') })
  .get(
    '/subscriptions/:subscriptionId',
    sValidator('param', v.object({ subscriptionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/channelPrices',
    sValidator('param', v.object({ subscriptionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/features',
    sValidator('param', v.object({ subscriptionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/prepaidBalance',
    sValidator('param', v.object({ subscriptionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/prepaidSettings',
    sValidator('param', v.object({ subscriptionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:subscriptionId/prepaidSettings',
    sValidator('param', v.object({ subscriptionId: v.string() })),
    sValidator('json', PrepaidSettingsInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/prepaidTransactions',
    sValidator('param', v.object({ subscriptionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:subscriptionId/profile',
    sValidator('param', v.object({ subscriptionId: v.string() })),
    sValidator('json', SubscriptionProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/teams',
    sValidator('param', v.object({ subscriptionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/userLicenses',
    sValidator('param', v.object({ subscriptionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
