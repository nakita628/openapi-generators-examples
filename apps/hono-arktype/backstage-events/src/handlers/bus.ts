import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { EventSchema } from '../components'

export const busHandler = new Hono()
  .post(
    '/bus/v1/events',
    sValidator(
      'json',
      type({
        event: EventSchema,
        'notifiedSubscribers?': type('string[]').describe(
          'The IDs of subscriptions that have already received this event',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bus/v1/subscriptions/:subscriptionId',
    sValidator('param', type({ subscriptionId: 'string' })),
    sValidator('json', type({ topics: type('string[]').describe('The topics to subscribe to') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bus/v1/subscriptions/:subscriptionId/events',
    sValidator('param', type({ subscriptionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
