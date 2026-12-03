import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SubscriptionsSchema } from '../components'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks/:endpointId',
    sValidator('param', v.object({ endpointId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:endpointId',
    sValidator('param', v.object({ endpointId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/webhooks/:endpointId',
    sValidator('param', v.object({ endpointId: v.string() })),
    sValidator('json', v.partial(v.object({ subscriptions: SubscriptionsSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:endpointId/test',
    sValidator('param', v.object({ endpointId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:endpointId/rotate',
    sValidator('param', v.object({ endpointId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
