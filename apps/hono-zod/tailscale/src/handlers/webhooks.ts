import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SubscriptionsSchema } from '../components'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks/:endpointId',
    sValidator('param', z.object({ endpointId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:endpointId',
    sValidator('param', z.object({ endpointId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/webhooks/:endpointId',
    sValidator('param', z.object({ endpointId: z.string() })),
    sValidator('json', z.object({ subscriptions: SubscriptionsSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:endpointId/test',
    sValidator('param', z.object({ endpointId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:endpointId/rotate',
    sValidator('param', z.object({ endpointId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
