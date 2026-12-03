import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SubscriptionRequestSchema, SubscriptionUpdateSchema } from '../components'

export const subscriptionsHandler = new Hono()
  .get(
    '/subscriptions',
    sValidator(
      'query',
      z.object({
        subscription_key: z.string().exactOptional(),
        subscription_type: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions',
    sValidator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
    sValidator('json', SubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId',
    sValidator('param', z.object({ subscriptionId: z.string() })),
    sValidator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:subscriptionId',
    sValidator('param', z.object({ subscriptionId: z.string() })),
    sValidator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
    sValidator('json', SubscriptionUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscriptions/:subscriptionId',
    sValidator('param', z.object({ subscriptionId: z.string() })),
    sValidator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
