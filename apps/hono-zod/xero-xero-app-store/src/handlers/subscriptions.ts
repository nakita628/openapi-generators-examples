import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateUsageRecordSchema, UpdateUsageRecordSchema } from '../components'

export const subscriptionsHandler = new Hono()
  .get(
    '/subscriptions/:subscriptionId',
    sValidator('param', z.object({ subscriptionId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:subscriptionId/items/:subscriptionItemId/usage-records',
    sValidator('param', z.object({ subscriptionId: z.uuid(), subscriptionItemId: z.uuid() })),
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', CreateUsageRecordSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:subscriptionId/items/:subscriptionItemId/usage-records/:usageRecordId',
    sValidator(
      'param',
      z.object({ subscriptionId: z.uuid(), subscriptionItemId: z.uuid(), usageRecordId: z.uuid() }),
    ),
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', UpdateUsageRecordSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/usage-records',
    sValidator('param', z.object({ subscriptionId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
