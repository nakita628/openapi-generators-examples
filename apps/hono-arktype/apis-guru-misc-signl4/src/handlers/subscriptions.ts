import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PrepaidSettingsInfoSchema, SubscriptionProfileSchema } from '../components'

export const subscriptionsHandler = new Hono()
  .get('/subscriptions', (c) => { throw new Error('Not implemented') })
  .get(
    '/subscriptions/:subscriptionId',
    sValidator('param', type({ subscriptionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/channelPrices',
    sValidator('param', type({ subscriptionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/features',
    sValidator('param', type({ subscriptionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/prepaidBalance',
    sValidator('param', type({ subscriptionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/prepaidSettings',
    sValidator('param', type({ subscriptionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:subscriptionId/prepaidSettings',
    sValidator('param', type({ subscriptionId: 'string' })),
    sValidator('json', PrepaidSettingsInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/prepaidTransactions',
    sValidator('param', type({ subscriptionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:subscriptionId/profile',
    sValidator('param', type({ subscriptionId: 'string' })),
    sValidator('json', SubscriptionProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/teams',
    sValidator('param', type({ subscriptionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/userLicenses',
    sValidator('param', type({ subscriptionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
