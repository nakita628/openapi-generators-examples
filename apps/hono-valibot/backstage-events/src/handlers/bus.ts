import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { EventSchema } from '../components'

export const busHandler = new Hono()
  .post(
    '/bus/v1/events',
    sValidator(
      'json',
      v.object({
        event: EventSchema,
        notifiedSubscribers: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The IDs of subscriptions that have already received this event'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bus/v1/subscriptions/:subscriptionId',
    sValidator('param', v.object({ subscriptionId: v.string() })),
    sValidator(
      'json',
      v.object({
        topics: v.pipe(v.array(v.string()), v.description('The topics to subscribe to')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bus/v1/subscriptions/:subscriptionId/events',
    sValidator('param', v.object({ subscriptionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
