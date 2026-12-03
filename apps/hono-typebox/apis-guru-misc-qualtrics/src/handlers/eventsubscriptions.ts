import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { SubscribeToEventBodySchema } from '../components'

export const eventsubscriptionsHandler = new Hono()
  .post('/eventsubscriptions/', tbValidator('json', SubscribeToEventBodySchema), (c) => { throw new Error('Not implemented') })
  .delete('/eventsubscriptions/', tbValidator('json', SubscribeToEventBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/eventsubscriptions/:SubscriptionId',
    tbValidator('param', Type.Object({ SubscriptionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
