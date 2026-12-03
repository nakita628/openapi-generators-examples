import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateUsageRecordSchema, UpdateUsageRecordSchema } from '../components'

export const subscriptionsHandler = new Hono()
  .get(
    '/subscriptions/:subscriptionId',
    sValidator('param', type({ subscriptionId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:subscriptionId/items/:subscriptionItemId/usage-records',
    sValidator('param', type({ subscriptionId: 'string.uuid', subscriptionItemId: 'string.uuid' })),
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', CreateUsageRecordSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:subscriptionId/items/:subscriptionItemId/usage-records/:usageRecordId',
    sValidator(
      'param',
      type({
        subscriptionId: 'string.uuid',
        subscriptionItemId: 'string.uuid',
        usageRecordId: 'string.uuid',
      }),
    ),
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', UpdateUsageRecordSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/usage-records',
    sValidator('param', type({ subscriptionId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
