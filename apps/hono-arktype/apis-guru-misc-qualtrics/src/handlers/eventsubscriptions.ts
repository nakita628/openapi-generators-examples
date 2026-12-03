import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SubscribeToEventBodySchema } from '../components'

export const eventsubscriptionsHandler = new Hono()
  .post('/eventsubscriptions/', sValidator('json', SubscribeToEventBodySchema), (c) => { throw new Error('Not implemented') })
  .delete('/eventsubscriptions/', sValidator('json', SubscribeToEventBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/eventsubscriptions/:SubscriptionId',
    sValidator('param', type({ SubscriptionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
