import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  AdditemsubscriptionGroupIdRequestSchema,
  InsertAddressesbygroupIdRequestSchema,
  UpdateSubscriptionbygroupIdRequestSchema,
} from '../components'

export const subscriptionsGroupHandler = new Hono()
  .get(
    '/subscriptions-group',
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
    '/subscriptions-group/list',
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
    '/subscriptions-group/nextPurchase/:dateStr',
    sValidator('param', v.object({ dateStr: v.string() })),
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
    '/subscriptions-group/simulate/:groupId',
    sValidator('param', v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) })),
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
    '/subscriptions-group/:groupId',
    sValidator('param', v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) })),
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
    '/subscriptions-group/:groupId',
    sValidator('param', v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) })),
    sValidator('json', UpdateSubscriptionbygroupIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions-group/:groupId/additem',
    sValidator('param', v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', AdditemsubscriptionGroupIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions-group/:groupId/addresses',
    sValidator('param', v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: [''] })) })),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions-group/:groupId/addresses',
    sValidator('param', v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', InsertAddressesbygroupIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/subscriptions-group/:groupId/cancel',
    sValidator('param', v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) })),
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
    '/subscriptions-group/:groupId/config',
    sValidator('param', v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) })),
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
    '/subscriptions-group/:groupId/conversation-message',
    sValidator('param', v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) })),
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
    '/subscriptions-group/:groupId/frequency-options',
    sValidator('param', v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) })),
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
    '/subscriptions-group/:groupId/payment-systems',
    sValidator('param', v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) })),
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
    '/subscriptions-group/:groupId/will-create',
    sValidator('param', v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) })),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions-group/:groupid/instances/:instanceId/retry',
    sValidator(
      'param',
      v.object({
        groupid: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        instanceId: v.string(),
      }),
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
