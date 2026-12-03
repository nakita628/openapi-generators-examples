import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SubscribeToEventBodySchema } from '../components'

export const eventsubscriptionsHandler = new Hono()
  .post('/eventsubscriptions/', sValidator('json', SubscribeToEventBodySchema), (c) => { throw new Error('Not implemented') })
  .delete('/eventsubscriptions/', sValidator('json', SubscribeToEventBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/eventsubscriptions/:SubscriptionId',
    sValidator('param', z.object({ SubscriptionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
