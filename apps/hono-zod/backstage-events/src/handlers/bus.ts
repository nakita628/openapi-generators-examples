import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { EventSchema } from '../components'

export const busHandler = new Hono()
  .post(
    '/bus/v1/events',
    sValidator(
      'json',
      z.object({
        event: EventSchema,
        notifiedSubscribers: z
          .array(z.string())
          .meta({ description: 'The IDs of subscriptions that have already received this event' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bus/v1/subscriptions/:subscriptionId',
    sValidator('param', z.object({ subscriptionId: z.string() })),
    sValidator(
      'json',
      z.object({ topics: z.array(z.string()).meta({ description: 'The topics to subscribe to' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bus/v1/subscriptions/:subscriptionId/events',
    sValidator('param', z.object({ subscriptionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
