import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { EventSchema } from '../components'

export const busHandler = new Hono()
  .post(
    '/bus/v1/events',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event: EventSchema,
          notifiedSubscribers: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The IDs of subscriptions that have already received this event',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bus/v1/subscriptions/:subscriptionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          topics: Schema.Array(Schema.String).annotate({
            description: 'The topics to subscribe to',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bus/v1/subscriptions/:subscriptionId/events',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
