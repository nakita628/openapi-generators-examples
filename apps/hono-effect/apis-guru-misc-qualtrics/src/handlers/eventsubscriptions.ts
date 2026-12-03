import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SubscribeToEventBodySchema } from '../components'

export const eventsubscriptionsHandler = new Hono()
  .post(
    '/eventsubscriptions/',
    sValidator('json', Schema.toStandardSchemaV1(SubscribeToEventBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/eventsubscriptions/',
    sValidator('json', Schema.toStandardSchemaV1(SubscribeToEventBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eventsubscriptions/:SubscriptionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ SubscriptionId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
