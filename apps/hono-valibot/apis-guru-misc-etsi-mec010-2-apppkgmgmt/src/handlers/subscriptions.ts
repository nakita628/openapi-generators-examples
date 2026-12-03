import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AppPkgSubscriptionSchema } from '../components'

export const subscriptionsHandler = new Hono()
  .get('/subscriptions', (c) => { throw new Error('Not implemented') })
  .post('/subscriptions', sValidator('json', AppPkgSubscriptionSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/subscriptions/:subscriptionId',
    sValidator('param', v.object({ subscriptionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscriptions/:subscriptionId',
    sValidator('param', v.object({ subscriptionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
