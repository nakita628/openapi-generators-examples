import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PrepaidSettingsInfoSchema, SubscriptionProfileSchema } from '../components'

export const subscriptionsHandler = new Hono()
  .get('/subscriptions', (c) => { throw new Error('Not implemented') })
  .get(
    '/subscriptions/:subscriptionId',
    sValidator('param', z.object({ subscriptionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/channelPrices',
    sValidator('param', z.object({ subscriptionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/features',
    sValidator('param', z.object({ subscriptionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/prepaidBalance',
    sValidator('param', z.object({ subscriptionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/prepaidSettings',
    sValidator('param', z.object({ subscriptionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:subscriptionId/prepaidSettings',
    sValidator('param', z.object({ subscriptionId: z.string() })),
    sValidator('json', PrepaidSettingsInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/prepaidTransactions',
    sValidator('param', z.object({ subscriptionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:subscriptionId/profile',
    sValidator('param', z.object({ subscriptionId: z.string() })),
    sValidator('json', SubscriptionProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/teams',
    sValidator('param', z.object({ subscriptionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/userLicenses',
    sValidator('param', z.object({ subscriptionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
