import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AppPkgSubscriptionSchema } from '../components'

export const subscriptionsHandler = new Hono()
  .get('/subscriptions', (c) => { throw new Error('Not implemented') })
  .post('/subscriptions', sValidator('json', AppPkgSubscriptionSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/subscriptions/:subscriptionId',
    sValidator('param', type({ subscriptionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscriptions/:subscriptionId',
    sValidator('param', type({ subscriptionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
