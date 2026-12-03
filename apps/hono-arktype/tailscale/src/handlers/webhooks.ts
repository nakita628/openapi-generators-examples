import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SubscriptionsSchema } from '../components'

export const webhooksHandler = new Hono()
  .get('/webhooks/:endpointId', sValidator('param', type({ endpointId: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/webhooks/:endpointId', sValidator('param', type({ endpointId: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/webhooks/:endpointId',
    sValidator('param', type({ endpointId: 'string' })),
    sValidator('json', type({ 'subscriptions?': SubscriptionsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:endpointId/test',
    sValidator('param', type({ endpointId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:endpointId/rotate',
    sValidator('param', type({ endpointId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
