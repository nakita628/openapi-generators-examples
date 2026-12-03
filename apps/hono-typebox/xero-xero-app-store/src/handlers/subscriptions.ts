import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CreateUsageRecordSchema, UpdateUsageRecordSchema } from '../components'

export const subscriptionsHandler = new Hono()
  .get(
    '/subscriptions/:subscriptionId',
    tbValidator('param', Type.Object({ subscriptionId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:subscriptionId/items/:subscriptionItemId/usage-records',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String({ format: 'uuid' }),
        subscriptionItemId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', CreateUsageRecordSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:subscriptionId/items/:subscriptionItemId/usage-records/:usageRecordId',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String({ format: 'uuid' }),
        subscriptionItemId: Type.String({ format: 'uuid' }),
        usageRecordId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', UpdateUsageRecordSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/usage-records',
    tbValidator('param', Type.Object({ subscriptionId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
