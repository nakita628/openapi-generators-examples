import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { AppPkgSubscriptionSchema } from '../components'

export const subscriptionsHandler = new Hono()
  .get('/subscriptions', (c) => { throw new Error('Not implemented') })
  .post('/subscriptions', tbValidator('json', AppPkgSubscriptionSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/subscriptions/:subscriptionId',
    tbValidator('param', Type.Object({ subscriptionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscriptions/:subscriptionId',
    tbValidator('param', Type.Object({ subscriptionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
