import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { EventSchema } from '../components'

export const busHandler = new Hono()
  .post(
    '/bus/v1/events',
    tbValidator(
      'json',
      Type.Object({
        event: EventSchema,
        notifiedSubscribers: Type.Optional(
          Type.Array(Type.String(), {
            description: 'The IDs of subscriptions that have already received this event',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bus/v1/subscriptions/:subscriptionId',
    tbValidator('param', Type.Object({ subscriptionId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        topics: Type.Array(Type.String(), { description: 'The topics to subscribe to' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bus/v1/subscriptions/:subscriptionId/events',
    tbValidator('param', Type.Object({ subscriptionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
