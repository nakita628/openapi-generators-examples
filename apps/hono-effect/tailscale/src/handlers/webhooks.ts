import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SubscriptionsSchema } from '../components'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks/:endpointId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ endpointId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:endpointId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ endpointId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/webhooks/:endpointId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ endpointId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ subscriptions: Schema.optionalKey(SubscriptionsSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:endpointId/test',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ endpointId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:endpointId/rotate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ endpointId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
