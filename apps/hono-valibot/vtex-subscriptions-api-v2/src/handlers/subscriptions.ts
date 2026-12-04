import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  InsertAddressesforSubscriptionRequestSchema,
  UpdateSubscriptionsbySubscriptionIdRequestSchema,
} from '../components'

export const subscriptionsHandler = new Hono()
  .get(
    '/subscriptions',
    sValidator(
      'query',
      v.object({ customerId: v.pipe(v.string(), v.metadata({ examples: ['user@vtex.com.br'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/list',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId',
    sValidator(
      'param',
      v.object({ subscriptionId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/subscriptions/:subscriptionId',
    sValidator(
      'param',
      v.object({ subscriptionId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', UpdateSubscriptionsbySubscriptionIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:subscriptionId/addresses',
    sValidator(
      'param',
      v.object({ subscriptionId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.pipe(v.array(InsertAddressesforSubscriptionRequestSchema), v.description('')),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/subscriptions/:subscriptionId/cancel',
    sValidator(
      'param',
      v.object({ subscriptionId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/frequency-options',
    sValidator(
      'param',
      v.object({ subscriptionId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
