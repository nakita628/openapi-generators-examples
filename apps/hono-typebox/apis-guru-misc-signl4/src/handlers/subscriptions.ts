import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PrepaidSettingsInfoSchema, SubscriptionProfileSchema } from '../components'

export const subscriptionsHandler = new Hono()
  .get('/subscriptions', (c) => { throw new Error('Not implemented') })
  .get(
    '/subscriptions/:subscriptionId',
    tbValidator('param', Type.Object({ subscriptionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/channelPrices',
    tbValidator('param', Type.Object({ subscriptionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/features',
    tbValidator('param', Type.Object({ subscriptionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/prepaidBalance',
    tbValidator('param', Type.Object({ subscriptionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/prepaidSettings',
    tbValidator('param', Type.Object({ subscriptionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:subscriptionId/prepaidSettings',
    tbValidator('param', Type.Object({ subscriptionId: Type.String() })),
    tbValidator('json', PrepaidSettingsInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/prepaidTransactions',
    tbValidator('param', Type.Object({ subscriptionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:subscriptionId/profile',
    tbValidator('param', Type.Object({ subscriptionId: Type.String() })),
    tbValidator('json', SubscriptionProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/teams',
    tbValidator('param', Type.Object({ subscriptionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/userLicenses',
    tbValidator('param', Type.Object({ subscriptionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
