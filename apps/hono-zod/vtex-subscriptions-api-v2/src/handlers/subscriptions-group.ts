import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions-group/list',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions-group/nextPurchase/:dateStr',
    sValidator('param', z.object({ dateStr: z.string() })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions-group/simulate/:groupId',
    sValidator('param', z.object({ groupId: z.string().meta({ examples: ['1'] }) })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions-group/:groupId',
    sValidator('param', z.object({ groupId: z.string().meta({ examples: ['1'] }) })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/subscriptions-group/:groupId',
    sValidator('param', z.object({ groupId: z.string().meta({ examples: ['1'] }) })),
    sValidator('json', UpdateSubscriptionbygroupIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions-group/:groupId/additem',
    sValidator('param', z.object({ groupId: z.string().meta({ examples: ['1'] }) })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    sValidator('json', AdditemsubscriptionGroupIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions-group/:groupId/addresses',
    sValidator('param', z.object({ groupId: z.string().meta({ examples: [''] }) })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions-group/:groupId/addresses',
    sValidator('param', z.object({ groupId: z.string().meta({ examples: ['1'] }) })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    sValidator('json', InsertAddressesbygroupIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/subscriptions-group/:groupId/cancel',
    sValidator('param', z.object({ groupId: z.string().meta({ examples: ['1'] }) })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions-group/:groupId/config',
    sValidator('param', z.object({ groupId: z.string().meta({ examples: ['1'] }) })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions-group/:groupId/conversation-message',
    sValidator('param', z.object({ groupId: z.string().meta({ examples: ['1'] }) })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions-group/:groupId/frequency-options',
    sValidator('param', z.object({ groupId: z.string().meta({ examples: ['1'] }) })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions-group/:groupId/payment-systems',
    sValidator('param', z.object({ groupId: z.string().meta({ examples: ['1'] }) })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions-group/:groupId/will-create',
    sValidator('param', z.object({ groupId: z.string().meta({ examples: ['1'] }) })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions-group/:groupid/instances/:instanceId/retry',
    sValidator(
      'param',
      z.object({ groupid: z.string().meta({ examples: ['1'] }), instanceId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
