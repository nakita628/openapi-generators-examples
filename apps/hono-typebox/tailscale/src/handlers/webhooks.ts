import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { SubscriptionsSchema } from '../components'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks/:endpointId',
    tbValidator('param', Type.Object({ endpointId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:endpointId',
    tbValidator('param', Type.Object({ endpointId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/webhooks/:endpointId',
    tbValidator('param', Type.Object({ endpointId: Type.String() })),
    tbValidator('json', Type.Object({ subscriptions: Type.Optional(SubscriptionsSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:endpointId/test',
    tbValidator('param', Type.Object({ endpointId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:endpointId/rotate',
    tbValidator('param', Type.Object({ endpointId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
