import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  InsertAddressesforSubscriptionRequestSchema,
  UpdateSubscriptionsbySubscriptionIdRequestSchema,
} from '../components'

export const subscriptionsHandler = new Hono()
  .get(
    '/subscriptions',
    sValidator(
      'query',
      z.object({ customerId: z.string().meta({ examples: ['user@vtex.com.br'] }) }),
    ),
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
    '/subscriptions/list',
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
    '/subscriptions/:subscriptionId',
    sValidator('param', z.object({ subscriptionId: z.string().meta({ examples: ['1'] }) })),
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
    '/subscriptions/:subscriptionId',
    sValidator('param', z.object({ subscriptionId: z.string().meta({ examples: ['1'] }) })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator('json', UpdateSubscriptionsbySubscriptionIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:subscriptionId/addresses',
    sValidator('param', z.object({ subscriptionId: z.string().meta({ examples: ['1'] }) })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.array(InsertAddressesforSubscriptionRequestSchema).meta({ description: '' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/subscriptions/:subscriptionId/cancel',
    sValidator('param', z.object({ subscriptionId: z.string().meta({ examples: ['1'] }) })),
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
    '/subscriptions/:subscriptionId/frequency-options',
    sValidator('param', z.object({ subscriptionId: z.string().meta({ examples: ['1'] }) })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
